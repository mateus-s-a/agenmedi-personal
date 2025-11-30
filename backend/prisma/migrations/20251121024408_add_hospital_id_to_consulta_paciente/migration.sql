-- AlterTable
ALTER TABLE "public"."consultas" ADD COLUMN     "hospitalId" TEXT;

-- AlterTable
ALTER TABLE "public"."pacientes" ADD COLUMN     "hospitalId" TEXT;

-- AddForeignKey
ALTER TABLE "public"."pacientes" ADD CONSTRAINT "pacientes_hospitalId_fkey" FOREIGN KEY ("hospitalId") REFERENCES "public"."hospitais"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consultas" ADD CONSTRAINT "consultas_hospitalId_fkey" FOREIGN KEY ("hospitalId") REFERENCES "public"."hospitais"("id") ON DELETE SET NULL ON UPDATE CASCADE;
