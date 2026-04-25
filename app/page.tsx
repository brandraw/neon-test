import { checkConnection, getItems } from "@/app/actions";
import CreateItemForm from "@/app/components/CreateItemForm";
import ItemRow from "@/app/components/ItemRow";

export const dynamic = "force-dynamic";

export default async function Home() {
  const connection = await checkConnection();
  const items = connection.ok ? await getItems() : [];

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-12 sm:px-10">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            Neon CRUD 테스트
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            DATABASE_URL 환경변수에 연결된 Neon Postgres에 항목을 만들고, 읽고,
            수정하고, 삭제해 보세요.
          </p>
        </header>

        <section
          className={`rounded-lg border p-4 text-sm ${
            connection.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"
              : "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100"
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                connection.ok ? "bg-emerald-500" : "bg-red-500"
              }`}
              aria-hidden
            />
            <strong className="font-semibold">
              {connection.ok ? "연결 성공" : "연결 실패"}
            </strong>
          </div>
          {connection.ok ? (
            <p className="mt-1 break-all font-mono text-xs opacity-80">
              {connection.version}
            </p>
          ) : (
            <p className="mt-1 break-all font-mono text-xs opacity-80">
              {connection.error}
            </p>
          )}
        </section>

        {connection.ok && (
          <>
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-medium text-black dark:text-white">
                새 항목 추가
              </h2>
              <CreateItemForm />
            </section>

            <section className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-medium text-black dark:text-white">
                  항목 목록
                </h2>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  총 {items.length}개
                </span>
              </div>
              {items.length === 0 ? (
                <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                  아직 항목이 없습니다. 위 폼에서 첫 번째 항목을 추가해 보세요.
                </div>
              ) : (
                <ul className="flex flex-col gap-2">
                  {items.map((item) => (
                    <ItemRow key={item.id} item={item} />
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
