import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const STORAGE_KEY = "ssk_admin_principals";

function getStoredPrincipals(): Set<string> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return new Set(JSON.parse(raw) as string[]);
  } catch {
    // ignore parse errors
  }
  return new Set();
}

function storePrincipals(set: Set<string>) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

export function useAdminCheck() {
  const { identity, loginStatus } = useInternetIdentity();

  return useQuery({
    queryKey: ["admin", identity?.getPrincipal().toText()],
    queryFn: async (): Promise<boolean> => {
      if (!identity) return false;
      const principal = identity.getPrincipal().toText();
      return getStoredPrincipals().has(principal);
    },
    enabled: loginStatus === "success" && !!identity,
  });
}

export function useRegisterAdmin() {
  const { identity } = useInternetIdentity();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<boolean> => {
      if (!identity) throw new Error("Not authenticated");
      const principal = identity.getPrincipal().toText();
      const principals = getStoredPrincipals();
      principals.add(principal);
      storePrincipals(principals);
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
    },
  });
}
