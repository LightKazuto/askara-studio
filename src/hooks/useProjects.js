import { useEffect, useState } from "react";
import { api } from "../lib/api";

// Ambil project dari server Express (diisi lewat /admin).
export default function useProjects() {
  const [state, setState] = useState({ projects: [], loading: true });

  useEffect(() => {
    api("/projects")
      .then((data) =>
        setState({
          loading: false,
          projects: data.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category,
            description: p.description,
            image: p.image_url,
            // Tanpa https:// browser menganggapnya path di situs ini
            url:
              p.url && !/^https?:\/\//i.test(p.url)
                ? `https://${p.url}`
                : p.url,
            tags: p.tags ?? [],
          })),
        }),
      )
      .catch(() => setState({ projects: [], loading: false }));
  }, []);

  return state;
}
