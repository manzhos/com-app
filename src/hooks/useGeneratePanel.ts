import { useState } from "react";
import { apiPost } from "../api/api";
import { PanelDto } from "../types/panel";

interface GeneratePanelResponse {
  panels: PanelDto[];
}

export function useGeneratePanel() {
  const [loading, setLoading] = useState(false);
  const [panels, setPanels] = useState<PanelDto[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function generate(prompt: string) {
    setLoading(true);
    setError(null);

    try {
      const result = await apiPost<GeneratePanelResponse>("/comic/generate", {
        prompt,
      });
      setPanels(result.panels ?? []);
    } catch (e: any) {
      setError(e.message);
      setPanels([]);
    }

    setLoading(false);
  }

  return { loading, panels, error, generate };
}
