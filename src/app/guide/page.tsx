import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FlaskConical,
  GitBranch,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { ChaosSandboxSimulator } from "@/components/ChaosSandboxSimulator";
import { GuideCopyCode } from "@/components/GuideCopyCode";
import { GuideLandscapeGallery } from "@/components/GuideLandscapeGallery";
import { GuideSectionsShell } from "@/components/GuideSectionsShell";

const REPO_BLOB_BASE =
  "https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework/blob/main/";

const TRAINING_PILLARS = [
  {
    step: "01",
    title: "Air-Traffic Control Metaphor",
    summary:
      "Monitoring tools watch one server at a time. UACRF acts like air-traffic control: it observes multi-cloud signals, verifies telemetry freshness, maintains a live Neo4j dependency map, and blocks blind actions.",
    accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
    icon: Activity,
  },
  {
    step: "02",
    title: "Zero-Assumption UNKNOWN (Never Fake Green)",
    summary:
      "When metrics stop arriving or go stale, dashboards often stay green on cached values. UACRF immediately shifts risk state to UNKNOWN and rejects static docs or LLM guesses (SYNTHETIC_FALLBACK_FORBIDDEN).",
    accent: "text-amber-800 bg-amber-50 border-amber-200",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Strict OPA + Two-Person Custody",
    summary:
      "The Policy Gate enforces zero-assumption OPA 1.0.0 rules in production: non-prod rules can preauthorize within blast limits, production actions require a distinct second human approver, and a widened Neo4j delta invalidates stale approvals.",
    accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
    icon: Lock,
  },
  {
    step: "04",
    title: "Durable Sagas & 8-Layer Auto-Undo",
    summary:
      "The Recovery Orchestrator consumes a single-use signed RS256 token on Temporal workflows, executes bounded recovery, and proves all 8 layers (Infra -> Kubernetes -> App -> Data -> Security -> AI -> SLO -> Synthetic Checkout Probe)—rolling back automatically on failure.",
    accent: "text-blue-700 bg-blue-50 border-blue-200",
    icon: GitBranch,
  },
  {
    step: "05",
    title: "Advisory AI != Recovery Authority",
    summary:
      "AI advisors and optional Keras 3 + Ray (ml-trainer) forecasters stay strictly read-only in shadow mode. Blocking Critic objections remain visible, prompt injections are blocked (422), and model drift > 0.15 auto-demotes back to shadow.",
    accent: "text-blue-700 bg-blue-50 border-blue-200",
    icon: BrainCircuit,
  },
  {
    step: "06",
    title: "6 Sectors, Learn->Adapt & 13 Crosswalks",
    summary:
      "Pre-configured profiles for Finance, Healthcare, Government, Telecom, Energy, and General Enterprise cap autonomy levels, while Knowledge turns post-incident lessons into dual-approved adaptations and Reporting exports SOC 2 / DORA / ISO / HIPAA / FedRAMP OSCAL proof.",
    accent: "text-slate-700 bg-slate-100 border-slate-200",
    icon: Layers,
  },
];

const CURRICULUM_MODULES = [
  {
    level: "Level 0 · Beginner",
    title: "Module 00 · Cloud & Resilience Primer",
    file: "docs/training/00_START_HERE_ABSOLUTE_BEGINNERS_PRIMER.md",
    summary:
      "Zero prerequisites: how servers, APIs, containers, Neo4j vs. Postgres, SLI/SLO/RTO/RPO work, a 10-minute UI click-through, and complete glossary.",
  },
  {
    level: "Level 1 · Core",
    title: "Module 01 · Foundations & Why UACRF Exists",
    file: "docs/training/01_FOUNDATIONS_AND_WHY_UACRF_EXISTS.md",
    summary:
      "The 4 non-negotiable engineering pillars, Advice != Authority, Zero-Assumption UNKNOWN, FORCE RLS tenant isolation, and commercial product SKUs.",
  },
  {
    level: "Level 2A · Ingestion",
    title: "Module 02 · Discovery, Sectors, Evidence & Graph",
    file: "docs/training/02_DEEP_DIVE_INGESTION_EVIDENCE_AND_GRAPH.md",
    summary:
      "S01 30s delegation JWTs, S02 6 Critical Sector autonomy caps, S03 4-cloud read-only polling + PII scrubbers, S04 WORM proof, and S06 Neo4j drift.",
  },
  {
    level: "Level 2B · Recovery",
    title: "Module 03 · Rules, Assessments, OPA & Temporal",
    file: "docs/training/03_DEEP_DIVE_CONTROL_POLICY_AND_DURABLE_RECOVERY.md",
    summary:
      "S05 deterministic rules, P5 9-axis shared-fate analysis, P1 RS256 envelopes, zero-assumption S10 OPA + 409 widening check, and S11 8-layer auto-undo.",
  },
  {
    level: "Level 3 · AI & Audit",
    title: "Module 04 · AI Dissent, ML, OSCAL & Dual Lab",
    file: "docs/training/04_DEEP_DIVE_AI_SAFETY_ASSURANCE_AND_UI.md",
    summary:
      "S09 P7 non-majority Critic dissent, S08 Learn->Adapt dual approvals, Keras 3 + Ray drift auto-demotion, S14 OSCAL 1.1.2, and Browser + CLI lab.",
  },
  {
    level: "Level 4–5 · Expert",
    title: "Module 05 · Production Helm, Rego & Incident Drills",
    file: "docs/training/05_EXPERT_PRODUCTION_ARCHITECTURE_OPERATIONS_AND_MASTERY.md",
    summary:
      "Production Helm + Istio STRICT mTLS, baseline.rego precedence, multi-cloud auth internals, Postgres pool math, PITR/k6 drills, and Capstone.",
  },
];

const CASE_STUDY_CARDS = [
  {
    key: "northstar",
    badge: "Case 0 · Baseline",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    title: "Northstar Checkout",
    repo: "Canonical UACRF Baseline",
    cmd: "infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study northstar",
    proves:
      "Exercises baseline safety drills: telemetry blackout UNKNOWN, OPA outage DENY, Keycloak JWT/tenant spoof blocks, mid-approval topology widening (409), shared KMS/IdP detection, 8-layer auto-undo, and AI prompt/drift gates.",
  },
  {
    key: "aws-retail",
    badge: "Case 1 · AWS",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    title: "AWS Retail Store Sample App",
    repo: "aws-containers/retail-store-sample-app",
    cmd: "infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study aws-retail",
    proves:
      "Models retail-ui -> checkout -> orders (RDS Postgres) + carts (DynamoDB) + RabbitMQ: verifies CRITICAL detection on RDS throttling / queue backpressure and shared KMS/AZ failover coupling.",
  },
  {
    key: "gcp-boutique",
    badge: "Case 2 · Google Cloud",
    badgeClass: "border-blue-200 bg-blue-50 text-blue-700",
    title: "GCP Online Boutique",
    repo: "GoogleCloudPlatform/microservices-demo",
    cmd: "infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study gcp-boutique",
    proves:
      "Models frontend -> checkoutservice -> Redis cart + payment + Vertex AI recommender: verifies ELEVATED latency detection, AI prompt firewall, and automatic SHADOW model demotion on drift.",
  },
  {
    key: "azure-store",
    badge: "Case 3 · Azure",
    badgeClass: "border-sky-200 bg-sky-50 text-sky-700",
    title: "Azure AKS Store Demo",
    repo: "Azure-Samples/aks-store-demo",
    cmd: "infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study azure-store",
    proves:
      "Models store-front -> order-service -> Cosmos DB + Service Bus + Azure OpenAI: verifies CRITICAL RU throttling detection and mid-approval graph-widening 409 rejection before cutover.",
  },
  {
    key: "oci-cloud",
    badge: "Case 4 · Oracle Cloud",
    badgeClass: "border-orange-200 bg-orange-50 text-orange-800",
    title: "OCI Enterprise Cloud Native",
    repo: "oracle-samples/oci-cloud-native-sandbox",
    cmd: "infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study oci-cloud",
    proves:
      "Models oke-api-gateway -> oci-orders-svc -> Autonomous DB + OCI Streaming + OCI Vault KMS: verifies shared KMS OCID and single-region coupling detection alongside P1/OSCAL evidence.",
  },
];

export default function GuidePage() {
  return (
    <div>
      {/* HERO HEADER */}
      <section className="border-b border-slate-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <BookOpen className="h-3.5 w-3.5" /> Interactive Guide, Training &amp; Sandbox Playbook
            </div>
            <h1 className="font-display mt-4 text-4xl font-bold text-slate-950 sm:text-5xl lg:text-6xl">
              Understand UACRF, set it up, and run chaos drills cleanly.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              A plain-English walkthrough of the UACRF ecosystem, visual architecture blueprints,
              step-by-step platform setup (Docker Compose &amp; Helm), and how to launch the Chaos
              Toolkit simulation sandbox across AWS, Google Cloud, and Azure commerce case studies.
            </p>
          </div>
        </div>
      </section>

      <GuideSectionsShell>
      {/* 1. PLAIN-ENGLISH OVERVIEW & TRAINING */}
      <section id="training" data-guide-group="concepts" className="light-grid border-b border-slate-200 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Part 1 · UACRF Training in 5 Minutes
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Six core rules that keep autonomous resilience safe.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every module in UACRF—across telemetry discovery, evidence verification, policy
              gating, durable recovery, AI advisory, and compliance reporting—follows one invariant:{" "}
              <strong>advice never bypasses policy authority or proof</strong>.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TRAINING_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.step}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${p.accent}`}
                      >
                        <Icon className="h-3.5 w-3.5" /> Pillar {p.step}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-slate-950">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                  Complete Zero-to-Expert Track (`docs/training/README.md`)
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-slate-950">
                  Go from zero cloud background to production mastery across 6 structured modules.
                </h3>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Includes Quizzes, Answer Keys &amp; Capstone Scenarios
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {CURRICULUM_MODULES.map((mod) => (
                <div
                  key={mod.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <span className="inline-block rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {mod.level}
                    </span>
                    <h4 className="font-display mt-2.5 text-sm font-bold text-slate-950">
                      {mod.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{mod.summary}</p>
                  </div>
                  <a
                    href={`${REPO_BLOB_BASE}${mod.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code mt-3 inline-flex items-center gap-1 truncate text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 hover:underline"
                  >
                    Read module on GitHub ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SYSTEM & ARCHITECTURE LANDSCAPE GALLERY */}
      <section id="landscapes" data-guide-group="concepts" className="border-b border-slate-200 bg-white px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Part 2 · System &amp; Architecture Landscapes
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Inspect the ecosystem, control plane, zero-trust boundaries, and chaos sandbox.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Each visual below uses the same unified UACRF landscape format so engineers,
              operators, and auditors can share one mental model.
            </p>
          </div>

          <div className="mt-10">
            <GuideLandscapeGallery />
          </div>
        </div>
      </section>

      {/* 3. HOW TO SET UP UACRF */}
      <section id="setup-uacrf" data-guide-group="setup" className="light-grid border-b border-slate-200 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Part 3 · Platform Setup Guide
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Set up UACRF locally or deploy to Kubernetes via Helm.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Prerequisites: <strong>Docker Desktop</strong>,{" "}
              <strong>Python 3.11–3.13 (3.12 recommended)</strong>, and{" "}
              <strong>Java 25 / Maven</strong> (or run builds inside{" "}
              <code className="font-mono-code rounded bg-slate-200/70 px-1.5 py-0.5 text-xs">
                maven:3.9-eclipse-temurin-25
              </code>
              ).
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Server className="h-5 w-5 text-emerald-600" />
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Option A · Local Workbench &amp; Backing Services
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Boot PostgreSQL 17 (4 isolated databases across 12 RLS-enforced schemas), Neo4j 5.26,
                Redpanda/Kafka, LocalStack S3 Object Lock (via{" "}
                <code className="font-mono-code rounded bg-slate-100 px-1 py-0.5 text-xs">
                  minio
                </code>{" "}
                /{" "}
                <code className="font-mono-code rounded bg-slate-100 px-1 py-0.5 text-xs">
                  minio-init
                </code>{" "}
                compose services), Keycloak 26, OPA 1.0.0, Temporal 1.25, and the OTel Collector,
                then verify builds cleanly.
              </p>
              <GuideCopyCode
                label="Step 1 · Boot Backing Infrastructure Only"
                code={`docker compose up -d postgres neo4j neo4j-init redpanda \\\n  minio minio-init keycloak opa temporal otel-collector`}
              />
              <GuideCopyCode
                label="Step 2 · Boot Full Live UACRF Stack (Capabilities S01–S14 + Unified Portal & Gateway :8080, Workbench :8490)"
                code={`docker compose --profile uacrf up -d --build\n# Local / non-prod evaluation only; production deploys via Helm (Option B)`}
              />
              <GuideCopyCode
                label="Step 3 · Run Full Maven + Testcontainers Suite"
                code={`docker run --rm \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v /var/run/docker.sock:/var/run/docker.sock \\\n  -v "$HOME/.m2:/root/.m2" -v "$(pwd):/workspace" -w /workspace \\\n  -e TESTCONTAINERS_HOST_OVERRIDE=host.docker.internal \\\n  maven:3.9-eclipse-temurin-25 mvn -B verify`}
              />
            </div>

            <div className="min-w-0 space-y-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-blue-600" />
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Option B · Production Kubernetes Helm Chart
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Helm defaults enable Istio <strong>STRICT mTLS</strong>, default-deny{" "}
                <strong>NetworkPolicy</strong>, zero-assumption{" "}
                <strong>OPA 1.0.0 localhost sidecar</strong> on the <code className="font-mono-code rounded bg-slate-100 px-1 py-0.5 text-xs">uacrf-control-core</code> pod, and{" "}
                <strong>Keycloak PKCE OIDC</strong> on the Operations Portal.
              </p>
              <GuideCopyCode
                label="Deploy Core Control Plane (infra/helm/uacrf)"
                code={`helm upgrade --install uacrf ./infra/helm/uacrf \\\n  --namespace uacrf-prod --create-namespace \\\n  --set global.imageRegistry=<your-signed-registry> \\\n  --set global.imageTag=<pinned-release> \\\n  --set oauth2.jwtEnabled=true \\\n  --set oauth2.uxOidcEnabled=true \\\n  --set oauth2.oidcIssuerUri=https://<idp-host>/realms/uacrf \\\n  --set opa.enabled=true --set opa.strictFailClosed=true`}
              />
              <GuideCopyCode
                label="Optional · Enable ml-trainer (Parquet/SQL + Keras 3 + Ray)"
                code={`helm upgrade --install uacrf ./infra/helm/uacrf \\\n  --namespace uacrf-prod --reuse-values \\\n  --set mlTrainer.enabled=true \\\n  --set mlTrainer.datasetBaseUri=s3://<bucket>/verified-windows`}
              />
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              Day-1 Portal Operator Workflow (:8080)
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-slate-950">
              From blank sandbox to evaluated Multi-Service Fleet Heatmap (zero synthetic defaults)
            </h3>
            <ol className="mt-4 grid gap-4 text-sm text-slate-600 md:grid-cols-2 lg:grid-cols-5">
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="font-semibold text-slate-950">1. Org &amp; Team Setup</div>
                <p className="mt-1 text-xs leading-relaxed">
                  Provision isolated Sandbox &amp; Prod boundaries in <code className="font-mono-code">/setup</code> and invite teammates or external auditors under <code className="font-mono-code">/settings/access</code>.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="font-semibold text-slate-950">2. IaC Connect &amp; Poll</div>
                <p className="mt-1 text-xs leading-relaxed">
                  Copy a read-only CloudFormation/Terraform/Bicep pack in <code className="font-mono-code">/settings/connections</code>, verify permissions, and poll live inventory &amp; metrics.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="font-semibold text-slate-950">3. Promote Services</div>
                <p className="mt-1 text-xs leading-relaxed">
                  Review unregistered assets in <code className="font-mono-code">/services#promotion-inbox</code>, assign owner + criticality, and promote them with confirmed provider aliases.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="font-semibold text-slate-950">4. Link Customer Journeys</div>
                <p className="mt-1 text-xs leading-relaxed">
                  Open <code className="font-mono-code">/journeys</code> and attach services to Customer Journey steps so every dependency path is explicit instead of <code className="font-mono-code">Unmapped</code>.
                </p>
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="font-semibold text-slate-950">5. Evaluate Fleet, Propose &amp; CI Gate</div>
                <p className="mt-1 text-xs leading-relaxed">
                  Inspect <code className="font-mono-code">/control</code> Heatmap (<code className="font-mono-code">UNKNOWN</code> until evaluated), propose bounded fixes into <code className="font-mono-code">/control/approvals</code>, verify single-use JWS custody in <code className="font-mono-code">/recover</code>, and open <code className="font-mono-code">/help</code> anytime.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 4. HOW TO SET UP & RUN THE CHAOS SANDBOX */}
      <section id="setup-chaos" data-guide-group="chaos" className="bg-white px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                Part 4 · Chaos Simulation Sandbox Setup
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
                Run 12 Chaos Toolkit experiments across 5 sample apps &amp; Terraform labs.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Powered by Python <strong>Chaos Toolkit</strong> (<code className="font-mono-code rounded bg-slate-100 px-1.5 py-0.5 text-xs">chaostoolkit</code>) and{" "}
                <strong>Shopify Toxiproxy</strong>. Run everything locally in seconds with zero
                cloud spend, or aim the suite at live UACRF containers and upstream AWS/GCP/Azure
                commerce deployments.
              </p>
            </div>
            <Link
              href="/platform"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-slate-300"
            >
              Inspect Recovery Pipeline <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ChaosSandboxSimulator />

          <p className="mt-8 text-xs font-medium text-slate-500">
            Prefer running the real FastAPI &amp; Chaos Toolkit harness locally? Launch the interactive workbench on{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">
              http://127.0.0.1:8490
            </code>{" "}
            (complete with its built-in <strong>Quick Guide</strong> drawer and toggleable{" "}
            <strong>12-Surface Live Telemetry Stream Simulator</strong> across AWS, GCP, Azure, OCI,
            Inventory, Correlation, OTel OTLP, Prometheus, Datadog, PagerDuty v3, Traversal AI-SRE, and S05 Control)
            or execute all 12 verification experiments via the commands below:
          </p>

          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/50 p-7">
              <div className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-emerald-600" />
                <h3 className="font-display text-lg font-bold text-slate-950">
                  1. Install &amp; Run All 12 Chaos Experiments Locally
                </h3>
              </div>
              <GuideCopyCode
                label="Setup Isolated Python Venv, Run Suite & Launch Live Workbench"
                code={`python3 -m venv infra/chaos/.venv\ninfra/chaos/.venv/bin/pip install -r infra/chaos/requirements.txt\n(cd infra/chaos && .venv/bin/pytest -v)\ninfra/chaos/.venv/bin/uvicorn uacrf_chaos.target_server:app --host 127.0.0.1 --port 8490 --app-dir infra/chaos`}
              />
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/50 p-7">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-blue-600" />
                <h3 className="font-display text-lg font-bold text-slate-950">
                  2. Run With Live Toxiproxy Container &amp; Export Scorecard
                </h3>
              </div>
              <GuideCopyCode
                label="Boot Toxiproxy + Target Simulator Container"
                code={`docker compose -f infra/chaos/docker-compose.chaos.yml up -d\nUACRF_CHAOS_SANDBOX_URL=http://127.0.0.1:8490 \\\nUACRF_TOXIPROXY_URL=http://127.0.0.1:8474 \\\n  infra/chaos/.venv/bin/python infra/chaos/run_sandbox.py --case-study all\n# View: infra/chaos/artifacts/scorecard.html`}
              />
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CASE_STUDY_CARDS.map((cs) => (
              <div
                key={cs.key}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold ${cs.badgeClass}`}
                    >
                      {cs.badge}
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-600">{cs.repo}</span>
                  </div>
                  <h3 className="font-display mt-3 text-lg font-bold text-slate-950">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cs.proves}</p>
                </div>
                <div className="mt-4">
                  <GuideCopyCode label={`Run ${cs.key} profile`} code={cs.cmd} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </GuideSectionsShell>
    </div>
  );
}
