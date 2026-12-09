import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { notesQuery } from "@/lib/queries";
import NotesClient from "./Notes.client";
export const dynamic = "force-dynamic";
export default async function Notes() {
  const client = new QueryClient();
  await client.prefetchQuery(notesQuery());
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
