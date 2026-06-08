import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coffee,
  Dumbbell,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  Moon,
  Music,
  Plus,
  Search,
  Send,
  Sparkles,
  Users,
  Volleyball,
  WifiOff,
  X,
} from 'lucide-react';
import './styles.css';

const friends = [
  { id: 1, name: 'Ana Clara', avatar: 'AC', status: 'Disponível hoje', color: 'rose' },
  { id: 2, name: 'Lucas Melo', avatar: 'LM', status: 'Livre amanhã', color: 'blue' },
  { id: 3, name: 'Marina Costa', avatar: 'MC', status: 'Prefere esportes', color: 'green' },
  { id: 4, name: 'Pedro Lima', avatar: 'PL', status: 'Fim de semana', color: 'orange' },
];

const activities = [
  { id: 1, title: 'Café e conversa', icon: Coffee, category: 'Social', people: 4, place: 'Café Recife Antigo' },
  { id: 2, title: 'Vôlei na praia', icon: Volleyball, category: 'Esporte', people: 6, place: 'Boa Viagem' },
  { id: 3, title: 'Treino ao ar livre', icon: Dumbbell, category: 'Saúde', people: 3, place: 'Parque da Jaqueira' },
  { id: 4, title: 'Roda de música', icon: Music, category: 'Hobby', people: 5, place: 'Marco Zero' },
];

const availability = [
  { day: 'Segunda', periods: ['19:00', '20:00'] },
  { day: 'Terça', periods: ['18:30'] },
  { day: 'Quinta', periods: ['19:00', '21:00'] },
  { day: 'Sábado', periods: ['09:00', '16:00'] },
];

const initialSuggestions = [
  { id: 1, title: 'Vôlei na praia', date: 'Segunda, 20:00', match: '4 amigos disponíveis', place: 'Boa Viagem', confidence: 92, confirmed: false },
  { id: 2, title: 'Café e conversa', date: 'Quinta, 19:00', match: '3 amigos disponíveis', place: 'Café Recife Antigo', confidence: 86, confirmed: false },
  { id: 3, title: 'Treino ao ar livre', date: 'Sábado, 09:00', match: '2 amigos disponíveis', place: 'Parque da Jaqueira', confidence: 78, confirmed: false },
];

const agendaItems = [
  { id: 1, day: 'Segunda', date: '01 JUN', free: true, periods: ['19:00', '20:00'], highlight: 'Melhor dia para esporte' },
  { id: 2, day: 'Terça', date: '02 JUN', free: true, periods: ['18:30'], highlight: 'Bom para café rápido' },
  { id: 3, day: 'Quarta', date: '03 JUN', free: false, periods: [], highlight: 'Sem horários livres' },
  { id: 4, day: 'Quinta', date: '04 JUN', free: true, periods: ['19:00', '21:00'], highlight: '3 amigos compatíveis' },
  { id: 5, day: 'Sábado', date: '06 JUN', free: true, periods: ['09:00', '16:00'], highlight: 'Ideal para atividades ao ar livre' },
];

const inviteMessages = [
  { id: 1, name: 'Ana Clara', text: 'Topa vôlei hoje às 20h?', status: 'Confirmou presença' },
  { id: 2, name: 'Lucas Melo', text: 'O app encontrou esse horário em comum.', status: 'Visualizou' },
  { id: 3, name: 'Marina Costa', text: 'Depois podemos fazer uma pausa digital.', status: 'Aguardando resposta' },
];

function App() {
  const [selectedActivity, setSelectedActivity] = useState(activities[1]);
  const [activeTab, setActiveTab] = useState('home');
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [createdMeetups, setCreatedMeetups] = useState([]);
  const [selectedDay, setSelectedDay] = useState(agendaItems[0]);
  const [showComposer, setShowComposer] = useState(false);

  const currentSuggestion = useMemo(() => suggestions[0], [suggestions]);
  const confirmedMeetups = suggestions.filter((suggestion) => suggestion.confirmed);
  const totalMeetups = confirmedMeetups.length + createdMeetups.length;

  function confirmMeetup(id) {
    setSuggestions((items) => items.map((item) => item.id === id ? { ...item, confirmed: true } : item));
    setActiveTab('social');
  }

  function createMockMeetup() {
    const newMeetup = {
      id: Date.now(),
      title: selectedActivity.title,
      date: selectedDay.periods[0] ? `${selectedDay.day}, ${selectedDay.periods[0]}` : 'Sábado, 16:00',
      place: selectedActivity.place,
      match: 'Convite criado agora',
      confidence: 81,
      confirmed: true,
    };
    setCreatedMeetups((items) => [newMeetup, ...items]);
    setShowComposer(false);
    setActiveTab('social');
  }

  return (
    <main className="app-shell">
      <section className="phone-frame">
        <header className="topbar">
          <div>
            <div className="brand-row">
              <img className="brand-logo" src="/logo-borae.webp" alt="Logo boraê" />
            </div>
            <p className="eyebrow">convide • combine • saia</p>
            <h1>{activeTab === 'home' && 'Bora marcar algo?'}{activeTab === 'agenda' && 'Sua agenda boraê'}{activeTab === 'social' && 'Encontros combinados'}{activeTab === 'chat' && 'Convites e mensagens'}</h1>
          </div>
          <div className="status-pill">
            <WifiOff size={16} />
            Modo boraê
          </div>
        </header>

        {activeTab === 'home' && (
          <HomePage
            currentSuggestion={currentSuggestion}
            selectedActivity={selectedActivity}
            setSelectedActivity={setSelectedActivity}
            suggestions={suggestions}
            confirmMeetup={confirmMeetup}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'agenda' && (
          <AgendaPage
            selectedDay={selectedDay}
            setSelectedDay={setSelectedDay}
            setShowComposer={setShowComposer}
            showComposer={showComposer}
            selectedActivity={selectedActivity}
            setSelectedActivity={setSelectedActivity}
            createMockMeetup={createMockMeetup}
          />
        )}

        {activeTab === 'social' && (
          <MeetupsPage
            suggestions={suggestions}
            createdMeetups={createdMeetups}
            totalMeetups={totalMeetups}
            confirmMeetup={confirmMeetup}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'chat' && <ChatPage />}

        <nav className="bottom-nav">
          <button className={activeTab === 'home' ? 'active' : ''} onClick={() => setActiveTab('home')}><Home size={20} />Início</button>
          <button className={activeTab === 'agenda' ? 'active' : ''} onClick={() => setActiveTab('agenda')}><CalendarDays size={20} />Agenda</button>
          <button className={activeTab === 'social' ? 'active' : ''} onClick={() => setActiveTab('social')}><HeartHandshake size={20} />Encontros</button>
          <button className={activeTab === 'chat' ? 'active' : ''} onClick={() => setActiveTab('chat')}><MessageCircle size={20} />Chat</button>
        </nav>
      </section>
    </main>
  );
}

function HomePage({ currentSuggestion, selectedActivity, setSelectedActivity, suggestions, confirmMeetup, setActiveTab }) {
  return (
    <>
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-badge"><Sparkles size={15} /> Melhor horário encontrado</span>
          <h2>{currentSuggestion.title}</h2>
          <p>{currentSuggestion.date} • {currentSuggestion.place}</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => confirmMeetup(currentSuggestion.id)}><Send size={16} /> Confirmar encontro</button>
            <button className="ghost-btn" onClick={() => setActiveTab('agenda')}><CalendarDays size={16} /> Ver agenda</button>
          </div>
        </div>
        <div className="match-circle">
          <strong>{currentSuggestion.confidence}%</strong>
          <span>compatível</span>
        </div>
      </section>

      <section className="section-row">
        <div>
          <h3>Rolês para combinar</h3>
          <p>Escolha um plano e veja quem combina com você</p>
        </div>
        <button className="small-add" onClick={() => setActiveTab('agenda')}><Plus size={18} /></button>
      </section>

      <div className="activity-grid">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <button key={activity.id} className={`activity-card ${selectedActivity.id === activity.id ? 'selected' : ''}`} onClick={() => setSelectedActivity(activity)}>
              <span className="icon-box"><Icon size={22} /></span>
              <strong>{activity.title}</strong>
              <small>{activity.category} • {activity.people} pessoas</small>
            </button>
          );
        })}
      </div>

      <section className="content-card">
        <div className="card-title">
          <div>
            <h3>Horários disponíveis</h3>
            <p>Dados mockados do usuário</p>
          </div>
          <Clock size={20} />
        </div>
        <div className="availability-list">
          {availability.map((item) => (
            <div className="availability-item" key={item.day}>
              <span>{item.day}</span>
              <div>{item.periods.map((period) => <b key={period}>{period}</b>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="content-card suggestions-card">
        <div className="card-title">
          <div>
            <h3>Combinações encontradas</h3>
            <p>O boraê cruza horários, amigos e rolês</p>
          </div>
          <Users size={20} />
        </div>
        {suggestions.map((suggestion) => <SuggestionItem key={suggestion.id} suggestion={suggestion} onConfirm={confirmMeetup} />)}
      </section>

      <FriendsAndWellbeing />
    </>
  );
}

function AgendaPage({ selectedDay, setSelectedDay, setShowComposer, showComposer, selectedActivity, setSelectedActivity, createMockMeetup }) {
  return (
    <>
      <section className="summary-card">
        <div>
          <span className="hero-badge dark"><CalendarCheck size={15} /> 4 dias com horários livres</span>
          <h2>Escolha um dia</h2>
          <p>Veja seus horários livres e crie um encontro com base nos amigos disponíveis.</p>
        </div>
      </section>

      <div className="calendar-list">
        {agendaItems.map((item) => (
          <button key={item.id} className={`day-card ${selectedDay.id === item.id ? 'selected' : ''} ${!item.free ? 'disabled' : ''}`} onClick={() => setSelectedDay(item)}>
            <span>{item.date}</span>
            <strong>{item.day}</strong>
            <small>{item.highlight}</small>
          </button>
        ))}
      </div>

      <section className="content-card">
        <div className="card-title">
          <div>
            <h3>{selectedDay.day}</h3>
            <p>{selectedDay.free ? 'Horários livres encontrados' : 'Sem horários livres neste dia'}</p>
          </div>
          <CalendarDays size={20} />
        </div>
        <div className="time-slots">
          {selectedDay.periods.length ? selectedDay.periods.map((period) => <button key={period}>{period}</button>) : <p>Escolha outro dia para encontrar compatibilidades.</p>}
        </div>
      </section>

      <section className="content-card">
        <div className="card-title">
          <div>
            <h3>Criar encontro</h3>
            <p>Simulação com dados mockados</p>
          </div>
          <CalendarPlus size={20} />
        </div>
        {!showComposer ? (
          <button className="wide-action" onClick={() => setShowComposer(true)}><Plus size={18} /> Criar novo rolê</button>
        ) : (
          <div className="composer-box">
            <label>Atividade</label>
            <div className="activity-mini-grid">
              {activities.map((activity) => {
                const Icon = activity.icon;
                return <button key={activity.id} className={selectedActivity.id === activity.id ? 'selected' : ''} onClick={() => setSelectedActivity(activity)}><Icon size={16} /> {activity.title}</button>;
              })}
            </div>
            <label>Resumo gerado</label>
            <div className="mock-input">{selectedActivity.title} • {selectedDay.day} • {selectedDay.periods[0] || '16:00'} • {selectedActivity.place}</div>
            <div className="composer-actions">
              <button className="secondary-btn" onClick={() => setShowComposer(false)}><X size={16} /> Cancelar</button>
              <button className="primary-solid" onClick={createMockMeetup}><Check size={16} /> Criar encontro</button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function MeetupsPage({ suggestions, createdMeetups, totalMeetups, confirmMeetup, setActiveTab }) {
  const confirmed = suggestions.filter((item) => item.confirmed);
  const pending = suggestions.filter((item) => !item.confirmed);
  const allConfirmed = [...createdMeetups, ...confirmed];

  return (
    <>
      <section className="hero-card meetups-hero">
        <div className="hero-content">
          <span className="hero-badge"><HeartHandshake size={15} /> Rolês funcionando</span>
          <h2>{totalMeetups || 0} confirmado{totalMeetups === 1 ? '' : 's'}</h2>
          <p>Quando um rolê é confirmado, ele aparece aqui e pode ser usado na apresentação.</p>
        </div>
        <div className="match-circle"><strong>{pending.length}</strong><span>pendentes</span></div>
      </section>

      <section className="content-card suggestions-card">
        <div className="card-title"><div><h3>Confirmados</h3><p>Rolês já confirmados</p></div><CheckCircle2 size={20} /></div>
        {allConfirmed.length ? allConfirmed.map((item) => <ConfirmedCard key={item.id} item={item} />) : <EmptyState text="Nenhum encontro confirmado ainda. Confirme uma sugestão ou crie um encontro pela agenda." action="Criar pela agenda" onClick={() => setActiveTab('agenda')} />}
      </section>

      <section className="content-card suggestions-card">
        <div className="card-title"><div><h3>Sugestões pendentes</h3><p>Toque para confirmar um rolê</p></div><Sparkles size={20} /></div>
        {pending.map((suggestion) => <SuggestionItem key={suggestion.id} suggestion={suggestion} onConfirm={confirmMeetup} />)}
      </section>
    </>
  );
}

function ChatPage() {
  return (
    <>
      <section className="summary-card chat-summary">
        <div>
          <span className="hero-badge dark"><MessageCircle size={15} /> Convites enviados</span>
          <h2>Convites mockados</h2>
          <p>Esta tela simula a conversa entre amigos para combinar rolês presenciais.</p>
        </div>
      </section>
      <section className="chat-list">
        {inviteMessages.map((message) => (
          <article className="chat-card" key={message.id}>
            <div className="avatar green">{message.name.split(' ').map((n) => n[0]).join('')}</div>
            <div>
              <strong>{message.name}</strong>
              <p>{message.text}</p>
              <span>{message.status}</span>
            </div>
            <ChevronRight size={18} />
          </article>
        ))}
      </section>
    </>
  );
}

function SuggestionItem({ suggestion, onConfirm }) {
  return (
    <article className={`suggestion-item ${suggestion.confirmed ? 'confirmed' : ''}`}>
      <div className="suggestion-left">
        <span className="dot" />
        <div>
          <strong>{suggestion.title}</strong>
          <p><MapPin size={14} /> {suggestion.place}</p>
        </div>
      </div>
      <div className="suggestion-right">
        <span>{suggestion.date}</span>
        <small>{suggestion.match}</small>
        <button onClick={() => onConfirm(suggestion.id)}>{suggestion.confirmed ? 'Confirmado' : 'Confirmar'}</button>
      </div>
    </article>
  );
}

function ConfirmedCard({ item }) {
  return (
    <article className="confirmed-card">
      <div>
        <strong>{item.title}</strong>
        <p><Clock size={14} /> {item.date}</p>
        <p><MapPin size={14} /> {item.place}</p>
      </div>
      <span><CheckCircle2 size={15} /> Confirmado</span>
    </article>
  );
}

function EmptyState({ text, action, onClick }) {
  return (
    <div className="empty-state">
      <p>{text}</p>
      <button onClick={onClick}>{action}</button>
    </div>
  );
}

function FriendsAndWellbeing() {
  return (
    <>
      <section className="friends-strip">
        <div className="section-row compact">
          <div>
            <h3>Amigos próximos</h3>
            <p>Prontos para combinar algo</p>
          </div>
          <Search size={19} />
        </div>
        <div className="friend-list">
          {friends.map((friend) => (
            <div className="friend-card" key={friend.id}>
              <div className={`avatar ${friend.color}`}>{friend.avatar}</div>
              <strong>{friend.name}</strong>
              <span>{friend.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wellbeing-card">
        <Moon size={22} />
        <div>
          <strong>Bora desconectar um pouco</strong>
          <p>Depois de combinar, a ideia é usar menos tela e aproveitar mais o encontro presencial.</p>
        </div>
      </section>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
