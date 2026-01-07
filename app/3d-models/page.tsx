import ModelsGrid from "@/app/components/ModelsGrid";
import type { ModelsPageProps } from "@/app/types";
import { getModels } from "@/app/lib/models";

export default async function Page({ searchParams }: ModelsPageProps) {
  const params = await searchParams; // unwrap the promise
  const query = params?.query?.toLowerCase() || "";

  const models = await getModels();

  const filteredModels = query
    ? models.filter(
        model =>
          model.name.toLowerCase().includes(query) ||
          model.description.toLowerCase().includes(query)
      )
    : models;

  return (
    <>
      <form method="/3d-models" className="w-full px-5 md:px-0 md:max-w-xl mb-6">
        <input
          type="text"
          name="query"
          placeholder="E.g. dragon"
          autoComplete="off"
          defaultValue={query}
          className="w-full py-3 pl-5 pr-5 text-sm placeholder-gray-500 bg-white border border-[#606060] rounded-full focus:border-[#606060] focus:outline-none focus:ring-0 md:text-base"
        />
      </form>

      <ModelsGrid title="3D Models" models={filteredModels} />
    </>
  );
}
