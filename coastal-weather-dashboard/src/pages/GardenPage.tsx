// ── Types ────────────────────────────────────────────────────────────────────

interface Milestone {
  date: string; // ISO
  label: string;
  category: 'start' | 'transplant' | 'sow' | 'harvest' | 'task' | 'frost';
}

interface LifecycleStage {
  id: string;
  label: string;
  date: string; // ISO — the date this stage begins
  detail?: string;
}

interface AlliumVariety {
  name: string;
  varieties: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────
// Future: replace with GET /api/garden/milestones and GET /api/garden/alliums

const milestones: Milestone[] = [
  { date: '2026-01-18', label: 'Alliums seeded indoors',              category: 'start'     },
  { date: '2026-02-08', label: 'Peppers seeded indoors',              category: 'start'     },
  { date: '2026-03-08', label: 'Tomatoes seeded indoors',             category: 'start'     },
  { date: '2026-03-22', label: 'Basil seeded indoors',                category: 'start'     },
  { date: '2026-03-28', label: 'Tarp corn plot (4–6 weeks)',          category: 'task'      },
  { date: '2026-04-01', label: 'Plant apple tree',                    category: 'sow'       },
  { date: '2026-04-15', label: 'Direct sow carrots & lettuce',        category: 'sow'       },
  { date: '2026-04-19', label: 'Transplant alliums outdoors',         category: 'transplant'},
  { date: '2026-04-19', label: 'Start cucumber seeds indoors',        category: 'start'     },
  { date: '2026-04-19', label: 'Plant new strawberries & blueberries', category: 'sow'      },
  { date: '2026-05-01', label: 'Plant potatoes & onion sets',         category: 'sow'       },
  { date: '2026-05-17', label: 'Last frost ~May 15–20',               category: 'frost'     },
  { date: '2026-05-25', label: 'Transplant tomatoes, peppers, cucumbers, basil', category: 'transplant'},
  { date: '2026-06-10', label: 'Strawberry harvest begins',           category: 'harvest'   },
  { date: '2026-07-15', label: 'Garlic & allium harvest',             category: 'harvest'   },
  { date: '2026-08-15', label: 'Corn harvest begins',                 category: 'harvest'   },
];

const alliumStages: LifecycleStage[] = [
  { id: 'seeded',      label: 'Seeded',          date: '2026-01-18', detail: 'Jan 18'  },
  { id: 'sprouted',    label: 'Sprouted',         date: '2026-01-28', detail: '~Jan 28' },
  { id: 'growing',     label: 'Growing Indoors',  date: '2026-01-28', detail: 'Now'     },
  { id: 'harden',      label: 'Harden Off',       date: '2026-04-12', detail: 'Apr 12'  },
  { id: 'transplant',  label: 'Transplanted',     date: '2026-04-19', detail: 'Apr 19'  },
  { id: 'bulbing',     label: 'Bulbing',          date: '2026-06-01', detail: 'Jun 1'   },
  { id: 'harvest',     label: 'Harvest',          date: '2026-07-15', detail: 'Jul 15'  },
];

const alliumVarieties: AlliumVariety[] = [
  { name: 'Onions',   varieties: 'Red Tropea · Pompeii White' },
  { name: 'Shallots', varieties: 'Davidor'                    },
  { name: 'Leeks',    varieties: 'Giant Dawn'                 },
];

const tomatoStages: LifecycleStage[] = [
  { id: 'seeded',      label: 'Seeded',         date: '2026-03-08', detail: 'Mar 8'   },
  { id: 'sprouted',    label: 'Sprouted',        date: '2026-03-15', detail: '~Mar 15' },
  { id: 'growing',     label: 'Growing Indoors', date: '2026-03-15', detail: 'Now'     },
  { id: 'harden',      label: 'Harden Off',      date: '2026-05-18', detail: 'May 18'  },
  { id: 'transplant',  label: 'Transplanted',    date: '2026-05-25', detail: 'May 25'  },
  { id: 'flowering',   label: 'Flowering',       date: '2026-06-25', detail: '~Jun 25' },
  { id: 'harvest',     label: 'Harvest',         date: '2026-08-01', detail: '~Aug 1'  },
];

const tomatoVarieties: AlliumVariety[] = [
  { name: 'San Marzano',     varieties: 'Paste'     },
  { name: 'Homely Homer',    varieties: 'Beefsteak' },
  { name: 'Japanese Trifle', varieties: 'Heirloom'  },
  { name: 'Gobstopper',      varieties: 'Mini'      },
  { name: 'Wild Cherry',     varieties: 'Cherry'    },
  { name: 'Giant Belgium',   varieties: 'Heirloom'  },
];

const pepperStages: LifecycleStage[] = [
  { id: 'seeded',     label: 'Seeded',         date: '2026-02-08', detail: 'Feb 8'   },
  { id: 'sprouted',   label: 'Sprouted',        date: '2026-02-18', detail: '~Feb 18' },
  { id: 'growing',    label: 'Growing Indoors', date: '2026-02-18', detail: 'Now'     },
  { id: 'harden',     label: 'Harden Off',      date: '2026-05-18', detail: 'May 18'  },
  { id: 'transplant', label: 'Transplanted',    date: '2026-05-25', detail: 'May 25'  },
  { id: 'fruiting',   label: 'Fruiting',        date: '2026-07-15', detail: '~Jul 15' },
  { id: 'harvest',    label: 'Harvest',         date: '2026-08-01', detail: '~Aug 1'  },
];

const pepperVarieties: AlliumVariety[] = [
  { name: 'Yellow Bell',     varieties: 'Sweet'       },
  { name: 'Jalapeño',        varieties: 'Hot'         },
  { name: 'Blazin Banana',   varieties: 'Hot'         },
  { name: 'Hungarian Wax',   varieties: 'Medium hot'  },
  { name: 'Gatorade',        varieties: 'Sweet'       },
  { name: 'Habanero',        varieties: 'Very hot'    },
];

const potatoStages: LifecycleStage[] = [
  { id: 'chit',      label: 'Chitting',   date: '2026-04-10', detail: 'Apr 10'  },
  { id: 'plant',     label: 'Planted',    date: '2026-05-01', detail: 'May 1'   },
  { id: 'emergence', label: 'Emergence',  date: '2026-05-20', detail: '~May 20' },
  { id: 'hilling',   label: 'Hilling',    date: '2026-06-05', detail: '~Jun 5'  },
  { id: 'foliage',   label: 'Foliage',    date: '2026-06-20', detail: '~Jun 20' },
  { id: 'harvest',   label: 'Harvest',    date: '2026-08-15', detail: 'Aug 15'  },
];

const potatoVarieties: AlliumVariety[] = [
  { name: 'Kennebec', varieties: 'Main crop · good storage' },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function daysBetween(a: Date, b: Date) {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

type StageStatus = 'complete' | 'active' | 'upcoming';

function getStageStatus(
  stage: LifecycleStage,
  nextStage: LifecycleStage | undefined,
  today: Date
): StageStatus {
  const stageDate = new Date(stage.date);
  if (today < stageDate) return 'upcoming';
  if (nextStage && today >= new Date(nextStage.date)) return 'complete';
  return 'active';
}

// ── Milestone card ────────────────────────────────────────────────────────────

const categoryColor: Record<Milestone['category'], string> = {
  start:      'text-emerald-400',
  transplant: 'text-sky-400',
  sow:        'text-teal-400',
  harvest:    'text-amber-400',
  task:       'text-slate-300',
  frost:      'text-blue-300',
};

const categoryDot: Record<Milestone['category'], string> = {
  start:      'bg-emerald-500',
  transplant: 'bg-sky-500',
  sow:        'bg-teal-500',
  harvest:    'bg-amber-500',
  task:       'bg-slate-500',
  frost:      'bg-blue-400',
};

function MilestoneCard({ m, today }: { m: Milestone; today: Date }) {
  const date = new Date(m.date);
  const daysAway = daysBetween(today, date);
  const isPast = daysAway < 0;
  const isNow = daysAway >= -2 && daysAway <= 7;

  return (
    <div className={`flex items-start gap-3 rounded-xl px-4 py-3 border transition-colors ${
      isPast
        ? 'bg-slate-900/30 border-slate-800 opacity-40'
        : isNow
          ? 'bg-amber-950/30 border-amber-700/50'
          : 'bg-slate-800/50 border-slate-700/60'
    }`}>
      <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${categoryDot[m.category]} ${isPast ? 'opacity-50' : ''}`} />
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug ${isPast ? 'text-slate-500' : 'text-slate-200'}`}>
          {m.label}
        </p>
        <p className={`text-xs mt-0.5 ${categoryColor[m.category]} ${isPast ? 'opacity-60' : ''}`}>
          {formatDate(m.date)}
          {isNow && !isPast && (
            <span className="ml-2 text-amber-400 font-medium">
              {daysAway === 0 ? '· Today' : daysAway < 0 ? `· ${Math.abs(daysAway)}d ago` : `· in ${daysAway}d`}
            </span>
          )}
        </p>
      </div>
      {isPast && (
        <svg className="w-3.5 h-3.5 text-slate-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
  );
}

// ── Allium lifecycle tracker ──────────────────────────────────────────────────

function StageNode({ stage, status }: { stage: LifecycleStage; status: StageStatus }) {
  return (
    <div className="flex flex-col items-center gap-2 flex-1 min-w-0">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all z-10 ${
        status === 'complete'
          ? 'bg-emerald-600 border-emerald-500'
          : status === 'active'
            ? 'bg-emerald-400 border-emerald-300 shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/20'
            : 'bg-slate-800 border-slate-600'
      }`}>
        {status === 'complete' ? (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : status === 'active' ? (
          <span className="w-2.5 h-2.5 rounded-full bg-white" />
        ) : (
          <span className="w-2 h-2 rounded-full bg-slate-600" />
        )}
      </div>
      <div className="text-center">
        <p className={`text-xs font-medium leading-tight ${
          status === 'active' ? 'text-emerald-300' : status === 'complete' ? 'text-slate-400' : 'text-slate-500'
        }`}>
          {stage.label}
        </p>
        <p className={`text-xs mt-0.5 ${status === 'active' ? 'text-emerald-500' : 'text-slate-600'}`}>
          {stage.detail}
        </p>
      </div>
    </div>
  );
}

function Connector({ complete }: { complete: boolean }) {
  return (
    <div className={`h-0.5 flex-1 mt-4 transition-colors ${complete ? 'bg-emerald-600' : 'bg-slate-700'}`} />
  );
}

function CropTracker({
  title,
  subtitle,
  stages,
  varieties,
  today,
}: {
  title: string;
  subtitle: string;
  stages: LifecycleStage[];
  varieties: AlliumVariety[];
  today: Date;
}) {
  const statuses = stages.map((stage, i) => getStageStatus(stage, stages[i + 1], today));
  const activeIndex = statuses.findIndex((s) => s === 'active');

  return (
    <section className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700">
      <div className="flex justify-between items-center mb-1">
        <h2 className="text-white font-semibold text-lg">{title}</h2>
        {activeIndex >= 0 && (
          <span className="text-xs text-emerald-400 bg-emerald-950/50 border border-emerald-800/40 rounded-full px-3 py-1">
            {stages[activeIndex].label}
          </span>
        )}
      </div>

      <p className="text-slate-400 text-sm mb-6">{subtitle}</p>

      {/* Pipeline */}
      <div className="flex items-start">
        {stages.map((stage, i) => (
          <div key={stage.id} className="contents">
            <StageNode stage={stage} status={statuses[i]} />
            {i < stages.length - 1 && (
              <Connector complete={statuses[i] === 'complete'} />
            )}
          </div>
        ))}
      </div>

      {/* Variety rows */}
      <div className="mt-6 space-y-2 border-t border-slate-700/60 pt-4">
        {varieties.map((v) => (
          <div key={v.name} className="flex items-center gap-3">
            <span className="text-slate-300 text-sm w-32">{v.name}</span>
            <span className="text-slate-500 text-xs">{v.varieties}</span>
            <span className="ml-auto text-xs text-emerald-500">
              {activeIndex >= 0 ? stages[activeIndex].label : '—'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function GardenPage() {
  const today = new Date();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 flex flex-col gap-5">
      <header className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Balint Farm</h1>
          <p className="text-slate-400 text-sm">Scarborough, ME · Zone 5b/6a · Last frost ~May 15–20</p>
        </div>
      </header>

      {/* Key season milestones */}
      <section className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700">
        <h2 className="text-white font-semibold text-lg mb-4">2026 Season Milestones</h2>
        <div className="grid grid-cols-4 gap-2">
          {milestones.map((m) => (
            <MilestoneCard key={`${m.date}-${m.label}`} m={m} today={today} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <CropTracker
          title="Allium Tracker"
          subtitle="Onions · Shallots · Leeks — Started Jan 18 · Transplant Apr 19 · Harvest Jul 15"
          stages={alliumStages}
          varieties={alliumVarieties}
          today={today}
        />
        <CropTracker
          title="Potato Tracker"
          subtitle="Kennebec — Chit Apr 10 · Plant May 1 · Harvest Aug 15"
          stages={potatoStages}
          varieties={potatoVarieties}
          today={today}
        />
        <CropTracker
          title="Tomato Tracker"
          subtitle="6 varieties — Started Mar 8 · Transplant May 25 · Harvest ~Aug 1"
          stages={tomatoStages}
          varieties={tomatoVarieties}
          today={today}
        />
        <CropTracker
          title="Pepper Tracker"
          subtitle="Started Feb 8 · Transplant May 25 · Harvest ~Aug 1"
          stages={pepperStages}
          varieties={pepperVarieties}
          today={today}
        />
      </div>
    </div>
  );
}
