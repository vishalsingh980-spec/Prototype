const { useState, useEffect } = React;
const RechartsLib = typeof Recharts !== 'undefined' ? Recharts : window.Recharts || {};
const { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } = RechartsLib;
const Lucide = typeof lucideReact !== 'undefined' ? lucideReact : window.lucideReact || {};
const {
  Activity = () => null,
  CalendarCheck = () => null,
  FileText = () => null,
  HeartPulse = () => null,
  Settings = () => null,
  ShieldCheck = () => null,
  LogIn = () => null
} = Lucide;

const initialState = {
  persona: 'patient',
  loggedIn: false,
  login: { customerId: '', pin: '' },
  loginError: '',
  screen: 'home',
  appointment: {
    doctor: 'Dr. Meera Kapoor',
    specialty: 'Cardiology',
    location: 'Medanta Gurugram',
    date: 'Tomorrow',
    time: '10:40 AM',
    queue: 4,
    waitMin: 25,
    status: 'Booked'
  },
  vitals: [
    { day: 'Mar 27', systolic: 128, diastolic: 82, sugar: 132 },
    { day: 'Mar 28', systolic: 130, diastolic: 84, sugar: 136 },
    { day: 'Mar 29', systolic: 135, diastolic: 86, sugar: 140 },
    { day: 'Mar 30', systolic: 138, diastolic: 88, sugar: 144 },
    { day: 'Mar 31', systolic: 140, diastolic: 86, sugar: 148 },
    { day: 'Apr 1', systolic: 142, diastolic: 90, sugar: 150 },
    { day: 'Apr 2', systolic: 145, diastolic: 92, sugar: 154 }
  ],
  medicine: [
    { name: 'Atorvastatin 10mg', due: '9:00 PM', status: 'scheduled' },
    { name: 'Metoprolol 50mg', due: '10:00 PM', status: 'scheduled' },
    { name: 'Ecosprin 75mg', due: '8:00 AM', status: 'taken' }
  ],
  reports: [
    { id: 1, name: 'Lipid Panel', date: 'Apr 1', status: 'Ready', expanded: false },
    { id: 2, name: 'HbA1c', date: 'Mar 28', status: 'Ready', expanded: false },
    { id: 3, name: 'Complete Blood Count', date: 'Mar 20', status: 'Pending', expanded: false }
  ],
  alerts: [],
  demo: { notification: null }
};

const tabs = [
  { key: 'home', label: 'Home', icon: Activity },
  { key: 'appointments', label: 'Appointments', icon: CalendarCheck },
  { key: 'reports', label: 'Reports', icon: FileText },
  { key: 'vitals', label: 'Vitals', icon: HeartPulse },
  { key: 'profile', label: 'Profile', icon: Settings }
];

function App() {
  const [state, setState] = useState(() => {
    const existing = localStorage.getItem('medantaState');
    if (!existing) return initialState;
    try {
      const parsed = JSON.parse(existing);
      return { ...initialState, ...parsed };
    } catch (e) {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem('medantaState', JSON.stringify(state));
    console.log('app state:', state);
  }, [state]);

  const setPersona = (persona) => setState((prev) => ({ ...prev, persona }));
  const setScreen = (screen) => setState((prev) => ({ ...prev, screen }));
  const setLoginField = (field, value) => setState((prev) => ({ ...prev, login: { ...prev.login, [field]: value } }));
  const setLoginError = (error) => setState((prev) => ({ ...prev, loginError: error }));
  const addAlert = (message) => setState((prev) => ({ ...prev, alerts: [...prev.alerts, { id: Date.now(), message }] }));

  const login = () => {
    if (state.login.customerId === '1111' && state.login.pin === '0000') {
      setState((prev) => ({ ...prev, loggedIn: true, loginError: '', screen: 'home' }));
    } else {
      setLoginError('Invalid customer ID or PIN. Use 1111 / 0000');
    }
  };

  const renderVitalsCharts = () => {
    if (!LineChart || !ResponsiveContainer) {
      return <p className='text-xs text-red-500'>Charts cannot be rendered. Recharts failed to load.</p>;
    }

    return (
      <div className='space-y-3'>
        <div className='card p-2'>
          <div className='flex justify-between items-center mb-1'>
            <p className='text-xs text-slate-500'>Blood Pressure (mmHg)</p>
            <span className='text-[11px] text-teal-700 font-semibold'>Target 120/80</span>
          </div>
          <div className='h-32'>
            <ResponsiveContainer>
              <LineChart data={state.vitals}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e2f3eb' />
                <XAxis dataKey='day' tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip wrapperStyle={{ fontSize: '11px' }} />
                <ReferenceLine y={140} stroke='#ef4444' strokeDasharray='3 3' />
                <Line type='monotone' dataKey='systolic' stroke='#0f766e' strokeWidth={2} dot={{ r: 2 }} />
                <Line type='monotone' dataKey='diastolic' stroke='#1d4ed8' strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className='card p-2'>
          <div className='flex justify-between items-center mb-1'>
            <p className='text-xs text-slate-500'>Blood Sugar (mg/dL)</p>
            <span className='text-[11px] text-blue-700 font-semibold'>Goal under 140</span>
          </div>
          <div className='h-32'>
            <ResponsiveContainer>
              <LineChart data={state.vitals}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e2f3eb' />
                <XAxis dataKey='day' tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip wrapperStyle={{ fontSize: '11px' }} />
                <ReferenceLine y={140} stroke='#ef4444' strokeDasharray='3 3' />
                <Line type='monotone' dataKey='sugar' stroke='#2563eb' strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const mainPane = () => {
    switch (state.screen) {
      case 'home':
        return (
          <>
            <div className='card p-3 bg-emerald-50 border-emerald-100'>
              <p className='text-xs text-slate-700'>Upcoming appointment</p>
              <h3 className='text-base font-semibold'>{state.appointment.doctor}</h3>
              <p className='text-sm text-slate-700'>{state.appointment.date}, {state.appointment.time}</p>
            </div>
            <div className='grid grid-cols-2 gap-2 my-3'>
              {['Book Appointment', 'My Reports', 'Log Vitals', 'SOS'].map((item) => (
                <button key={item} className='card py-2 px-2 text-xs font-medium text-slate-700 hover:bg-cyan-50' onClick={() => {
                  if (item === 'Book Appointment') setScreen('appointments');
                  if (item === 'My Reports') setScreen('reports');
                  if (item === 'Log Vitals') setScreen('vitals');
                  if (item === 'SOS') addAlert('SOS triggered');
                }}>{item}</button>
              ))}
            </div>
            <div className='card p-3'>
              <p className='text-xs font-semibold mb-1'>Recent activity</p>
              <ul className='text-xs list-disc ml-5 text-slate-600'>
                <li>Lab report ready � Lipid Panel</li>
                <li>Dr. Kapoor updated prescription</li>
              </ul>
            </div>
          </>
        );
      case 'appointments':
        return (
          <div className='card p-3'>
            <p className='text-xs text-slate-500'>Next Appointment</p>
            <h3 className='font-semibold'>{state.appointment.doctor} ({state.appointment.specialty})</h3>
            <p className='text-xs'>{state.appointment.date}, {state.appointment.time}</p>
            <button className='mt-2 py-1 px-2 text-xs rounded bg-amber-100 text-amber-700' onClick={() => triggerDemo('doctorCancels')}>Simulate doctor cancellation</button>
          </div>
        );
      case 'reports':
        return (
          <div className='space-y-2'>
            {state.reports.map((report) => (
              <div key={report.id} className='card p-2'>
                <p className='text-xs font-semibold'>{report.name}</p>
                <p className='text-[11px] text-slate-500'>{report.date} � {report.status}</p>
              </div>
            ))}
          </div>
        );
      case 'vitals':
        return renderVitalsCharts();
      case 'profile':
        return <div className='card p-3'>Profile for {state.persona === 'patient' ? 'Ramesh' : 'Priya'}</div>;
      default:
        return <div className='text-xs text-slate-500'>Select a section</div>;
    }
  };

  if (!state.loggedIn) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-cyan-50 via-white to-slate-100 p-6'>
        <div className='phone-frame'>
          <div className='iphone-notch' />
          <div className='content p-5'>
            <h1 className='text-2xl app-title flex items-center gap-2'><ShieldCheck size={20} /> Medanta Health</h1>
            <p className='text-xs text-slate-500 mb-4'>Login as caregiver or patient</p>
            <div className='flex gap-2 mb-4'>
              <button className='flex-1 pill-button' onClick={() => setPersona('patient')}>Patient</button>
              <button className='flex-1 pill-button' onClick={() => setPersona('caregiver')}>Caregiver</button>
            </div>
            <div className='mb-4'>
              <span className='text-[10px] text-slate-500'>Instruction: enter 1111 / 0000 then click Login.</span>
            </div>
            <input className='w-full p-2 border rounded-lg mb-2' placeholder='Customer ID (1111)' value={state.login.customerId} onChange={(e) => setLoginField('customerId', e.target.value)} />
            <input className='w-full p-2 border rounded-lg mb-2' type='password' placeholder='PIN (0000)' value={state.login.pin} onChange={(e) => setLoginField('pin', e.target.value)} />
            {state.loginError && <p className='text-xs text-rose-600 mb-2'>{state.loginError}</p>}
            <button onClick={login} className='w-full py-2 bg-teal-600 text-white rounded-lg icon-btn'><LogIn size={16} /> Login</button>
            <p className='text-xs text-slate-400 mt-2'>Use credentials 1111 / 0000</p>
          </div>
          <div className='iphone-home-indicator' />
        </div>
      </div>
    );
  }

  return (
    <div className='flex items-start gap-4'>
      <div className='phone-frame'>
        <div className='iphone-notch' />
        <div className='content p-3'>
          <div className='flex items-center justify-between mb-3'>
            <div>
              <h1 className='text-lg font-bold'>{state.persona === 'patient' ? 'Good morning, Ramesh' : 'Good morning, Priya'}</h1>
              <p className='text-xs text-slate-500'>{state.persona === 'caregiver' ? 'Caring for: Ramesh Sharma' : 'Patient health dashboard'}</p>
            </div>
            <button className='text-xs text-teal-600' onClick={() => setState(initialState)}>Logout</button>
          </div>
          {mainPane()}
          <div className='mt-3 grid grid-cols-5 gap-2'>
            {tabs.map((tab) => {
                const Icon = tab.icon || (() => null);
                return (
                  <button key={tab.key} onClick={() => setScreen(tab.key)} className={`py-2 rounded-xl border text-[11px] ${state.screen === tab.key ? 'bg-teal-600 text-white border-teal-400' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    <div className='flex flex-col items-center gap-1'>
                      {React.createElement(Icon, { size: 16 })}
                      {tab.label}
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
        <div className='iphone-home-indicator' />
      </div>
      <div className='demo-panel p-3 bg-white border rounded-xl'>
        <h3 className='font-semibold mb-2'>Demo controls</h3>
        <button onClick={() => addAlert('New report available')} className='block w-full text-left text-xs mb-1 px-2 py-1 border rounded'>Lab report ready</button>
        <button onClick={() => addAlert('Doctor unavailable')} className='block w-full text-left text-xs mb-1 px-2 py-1 border rounded'>Doctor cancels</button>
        <button onClick={() => addAlert('Missed medicine')} className='block w-full text-left text-xs mb-1 px-2 py-1 border rounded'>Missed medicine</button>
        <button onClick={() => addAlert('Vitals overdue')} className='block w-full text-left text-xs mb-1 px-2 py-1 border rounded'>Missed vitals</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
