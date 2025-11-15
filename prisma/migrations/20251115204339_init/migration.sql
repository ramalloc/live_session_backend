-- CreateTable
CREATE TABLE "live_sessions" (
    "id" SERIAL NOT NULL,
    "type" TEXT NOT NULL,
    "unique_id" TEXT NOT NULL,
    "userurl" TEXT NOT NULL,

    CONSTRAINT "live_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "live_sessions_unique_id_key" ON "live_sessions"("unique_id");
