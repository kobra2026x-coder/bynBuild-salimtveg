import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { defaultProfiles, defaultSettings, type SalimSettings, type UserProfile } from "@/lib/salim-tv-data";
import type { ParsedChannel } from "@/lib/iptv-parser";

export type PlaylistStatus = "idle" | "loading" | "ready" | "error";
export type SavedPlaylist = { id: string; name: string; url: string; channelCount: number; status: PlaylistStatus; warnings: string[]; lastFetchedAt?: number; error?: string; channels?: ParsedChannel[] };

type SalimTvContextValue = {
  profiles: UserProfile[];
  activeProfile: UserProfile;
  settings: SalimSettings;
  playlists: SavedPlaylist[];
  currentChannel: ParsedChannel | null;
  setActiveProfile: (id: string) => void;
  addProfile: (name: string) => void;
  addPlaylist: (name: string, url: string) => string;
  removePlaylist: (id: string) => void;
  markPlaylistLoading: (id: string) => void;
  markPlaylistResult: (id: string, channels: ParsedChannel[], warnings: string[], fetchedAt: number) => void;
  markPlaylistError: (id: string, error: string) => void;
  playChannel: (channel: ParsedChannel) => void;
  updateSettings: (patch: Partial<SalimSettings>) => void;
  hydrated: boolean;
};

type PersistedState = { profiles: UserProfile[]; activeProfileId: string; settings: SalimSettings; playlists?: SavedPlaylist[] };
const STORAGE_KEY = "salim-tv-state-v1";
const SalimTvContext = createContext<SalimTvContextValue | null>(null);

export function SalimTvProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<UserProfile[]>(defaultProfiles);
  const [activeProfileId, setActiveProfileId] = useState(defaultProfiles[0].id);
  const [settings, setSettings] = useState<SalimSettings>(defaultSettings);
  const [playlists, setPlaylists] = useState<SavedPlaylist[]>([]);
  const [currentChannel, setCurrentChannel] = useState<ParsedChannel | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!mounted || !raw) return;
        try {
          const saved = JSON.parse(raw) as PersistedState;
          if (Array.isArray(saved.profiles) && saved.profiles.length > 0) setProfiles(saved.profiles);
          if (typeof saved.activeProfileId === "string") setActiveProfileId(saved.activeProfileId);
          if (saved.settings) setSettings({ ...defaultSettings, ...saved.settings });
          if (Array.isArray(saved.playlists)) setPlaylists(saved.playlists.map((playlist) => {
            const { channels, ...safePlaylist } = playlist;
            void channels;
            return { ...safePlaylist, status: playlist.status ?? "idle", warnings: playlist.warnings ?? [] };
          }));
        } catch {
          // Corrupt local state is ignored and replaced by safe defaults.
        }
      })
      .finally(() => mounted && setHydrated(true));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = { profiles, activeProfileId, settings, playlists: playlists.map(({ channels, ...playlist }) => { void channels; return playlist; }) };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => undefined);
  }, [activeProfileId, hydrated, playlists, profiles, settings]);

  const value = useMemo<SalimTvContextValue>(() => {
    const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0];
    return {
      profiles,
      activeProfile,
      settings,
      playlists,
      currentChannel,
      hydrated,
      setActiveProfile: setActiveProfileId,
      addProfile: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const id = `${trimmed.toLocaleLowerCase("ar").replace(/\s+/g, "-")}-${Date.now()}`;
        setProfiles((current) => [...current, { id, name: trimmed, avatar: trimmed.slice(0, 1), pinEnabled: false }]);
      },
      addPlaylist: (name, url) => {
        const id = `${Date.now()}`;
        setPlaylists((current) => [...current, { id, name: name.trim() || "قائمة IPTV", url: url.trim(), channelCount: 0, status: "idle", warnings: [] }]);
        return id;
      },
      removePlaylist: (id) => setPlaylists((current) => current.filter((playlist) => playlist.id !== id)),
      markPlaylistLoading: (id) => setPlaylists((current) => current.map((playlist) => playlist.id === id ? { ...playlist, status: "loading", error: undefined } : playlist)),
      markPlaylistResult: (id, channels, warnings, fetchedAt) => setPlaylists((current) => current.map((playlist) => playlist.id === id ? { ...playlist, channels, channelCount: channels.length, warnings, lastFetchedAt: fetchedAt, status: "ready", error: undefined } : playlist)),
      markPlaylistError: (id, error) => setPlaylists((current) => current.map((playlist) => playlist.id === id ? { ...playlist, status: "error", error } : playlist)),
      playChannel: setCurrentChannel,
      updateSettings: (patch) => setSettings((current) => ({ ...current, ...patch })),
    };
  }, [activeProfileId, currentChannel, hydrated, playlists, profiles, settings]);

  return <SalimTvContext.Provider value={value}>{children}</SalimTvContext.Provider>;
}

export function useSalimTv() {
  const value = useContext(SalimTvContext);
  if (!value) throw new Error("useSalimTv must be used inside SalimTvProvider");
  return value;
}
