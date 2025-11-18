/*
  Warnings:

  - You are about to drop the column `especialidade_id` on the `medicos` table. All the data in the column will be lost.
  - You are about to drop the `especialidades` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `relatorios` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."StatusConsulta" AS ENUM ('AGENDADA', 'CONFIRMADA', 'CANCELADA', 'REALIZADA', 'NAO_COMPARECEU');

-- CreateEnum
CREATE TYPE "public"."DiaSemana" AS ENUM ('DOMINGO', 'SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO');

-- DropForeignKey
ALTER TABLE "public"."medicos" DROP CONSTRAINT "medicos_especialidade_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."relatorios" DROP CONSTRAINT "relatorios_medico_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."relatorios" DROP CONSTRAINT "relatorios_paciente_id_fkey";

-- DropIndex
DROP INDEX "public"."hospitais_cnpj_key";

-- DropIndex
DROP INDEX "public"."pacientes_cpf_key";

-- DropIndex
DROP INDEX "public"."usuarios_cpf_key";

-- AlterTable
ALTER TABLE "public"."medicos" DROP COLUMN "especialidade_id",
ADD COLUMN     "especialidade" TEXT;

-- DropTable
DROP TABLE "public"."especialidades";

-- DropTable
DROP TABLE "public"."relatorios";

-- CreateTable
CREATE TABLE "public"."agenda_configs" (
    "id" TEXT NOT NULL,
    "dia_semana" "public"."DiaSemana" NOT NULL,
    "horario_inicio" TEXT NOT NULL,
    "horario_fim" TEXT NOT NULL,
    "almoco_inicio" TEXT,
    "almoco_fim" TEXT,
    "medico_id" TEXT NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agenda_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."consultas" (
    "id" TEXT NOT NULL,
    "data_hora_inicio" TIMESTAMP(3) NOT NULL,
    "data_hora_fim" TIMESTAMP(3) NOT NULL,
    "observacoes" TEXT,
    "status" "public"."StatusConsulta" NOT NULL DEFAULT 'AGENDADA',
    "medico_id" TEXT NOT NULL,
    "paciente_id" TEXT NOT NULL,
    "agendado_por_id" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "consultas_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."agenda_configs" ADD CONSTRAINT "agenda_configs_medico_id_fkey" FOREIGN KEY ("medico_id") REFERENCES "public"."medicos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consultas" ADD CONSTRAINT "consultas_medico_id_fkey" FOREIGN KEY ("medico_id") REFERENCES "public"."medicos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consultas" ADD CONSTRAINT "consultas_paciente_id_fkey" FOREIGN KEY ("paciente_id") REFERENCES "public"."pacientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consultas" ADD CONSTRAINT "consultas_agendado_por_id_fkey" FOREIGN KEY ("agendado_por_id") REFERENCES "public"."secretarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
