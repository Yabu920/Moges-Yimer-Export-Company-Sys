-- Phase 3B: Supabase Data API & Row Level Security (RLS) Lockdown
-- Purpose:
--   Prevent anonymous or authenticated PostgREST Data API access to all application
--   tables in the `public` schema. All database access MUST go through the Express
--   backend API using server-side authentication, authorization, and Zod validation.
--
-- Compatibility:
--   Safe to execute on BOTH Supabase PostgreSQL (where `anon` / `authenticated` roles
--   exist) AND standard PostgreSQL (where those roles do not exist).
--   Contains NO destructive DDL (no DROP, no TRUNCATE, no DELETE).

-- 1. Enable Row Level Security (default-deny: no permissive anon/authenticated policies)
ALTER TABLE "public"."Role" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Permission" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."RolePermission" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."AdminUser" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."AdminSession" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Page" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."PageSection" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Translation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."MediaAsset" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."CoffeeCategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."CoffeeOrigin" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Farm" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."CoffeeProduct" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."CoffeeLot" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."QualitySpecification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Certification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."CoffeeProductCertification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."JournalArticle" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."FaqCategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."FaqEntry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."NavigationItem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."SiteSetting" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."SampleRequest" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."BulkQuoteRequest" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."ContactInquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."AuditLog" ENABLE ROW LEVEL SECURITY;

-- 2. Revoke direct schema, table, sequence, and function privileges from PUBLIC and Supabase Data API roles
REVOKE ALL ON ALL TABLES IN SCHEMA "public" FROM PUBLIC;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA "public" FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "public" FROM PUBLIC;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    EXECUTE 'REVOKE USAGE ON SCHEMA "public" FROM anon';
    EXECUTE 'REVOKE ALL ON ALL TABLES IN SCHEMA "public" FROM anon';
    EXECUTE 'REVOKE ALL ON ALL SEQUENCES IN SCHEMA "public" FROM anon';
    EXECUTE 'REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "public" FROM anon';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON TABLES FROM anon';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM anon';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM anon';
  END IF;

  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    EXECUTE 'REVOKE USAGE ON SCHEMA "public" FROM authenticated';
    EXECUTE 'REVOKE ALL ON ALL TABLES IN SCHEMA "public" FROM authenticated';
    EXECUTE 'REVOKE ALL ON ALL SEQUENCES IN SCHEMA "public" FROM authenticated';
    EXECUTE 'REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "public" FROM authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON TABLES FROM authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM authenticated';
  END IF;
END
$$;

-- Note on least-privilege production role:
-- After applying migrations with the owner/migration role, optionally create a dedicated
-- non-owner runtime role (SELECT, INSERT, UPDATE, DELETE only — NO CREATE/DROP/ALTER)
-- and set DATABASE_URL in production to use that runtime role.
