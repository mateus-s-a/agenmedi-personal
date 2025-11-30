-- DropForeignKey
ALTER TABLE "public"."diretores" DROP CONSTRAINT "diretores_usuario_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."medicos" DROP CONSTRAINT "medicos_usuario_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."secretarios" DROP CONSTRAINT "secretarios_usuario_id_fkey";

-- AddForeignKey
ALTER TABLE "public"."medicos" ADD CONSTRAINT "medicos_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."secretarios" ADD CONSTRAINT "secretarios_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."diretores" ADD CONSTRAINT "diretores_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
