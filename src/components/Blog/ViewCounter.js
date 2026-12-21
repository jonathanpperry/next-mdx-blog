
"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useEffect, useState } from "react";

const supabase = createClientComponentClient();

const ViewCounter = ({ slug, noCount = false, showCount = true }) => {
  const [views, setViews] = useState(0);

  // Increment the view count.
  useEffect(() => {
    if (noCount || !slug) return;

    let cancelled = false;

    const incrementView = async () => {
      try {
        const { error } = await supabase.rpc("increment", {
          slug_text: slug,
        });

        if (error && !cancelled) {
          console.warn("Unable to increment blog view count:", error.message);
        }
      } catch (error) {
        if (!cancelled) {
          console.warn(
            "Blog view count increment failed:",
            error.message || error
          );
        }
      }
    };

    incrementView();

    return () => {
      cancelled = true;
    };
  }, [slug, noCount]);

  // Retrieve the current view count.
  useEffect(() => {
    if (!slug) {
      return;
    }

    let cancelled = false;

    const getViews = async () => {
      try {
        const { data, error } = await supabase
          .from("views")
          .select("count")
          .eq("slug", slug)
          .single();

        if (cancelled) return;

        if (error) {
          console.warn("Unable to retrieve blog view count:", error.message);
          setViews(0);
          return;
        }

        setViews(data?.count ?? 0);
      } catch (error) {
        if (!cancelled) {
          console.warn(
            "Blog view count retrieval failed:",
            error.message || error
          );
          setViews(0);
        }
      }
    };

    getViews();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!showCount) return null;

  return <div>{views} views</div>;
};

export default ViewCounter;
