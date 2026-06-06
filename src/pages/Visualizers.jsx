import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { Eye, Play, RotateCcw, Plus, Minus, Shuffle } from 'lucide-react';

export default function Visualizers() {
  const { language: uiLang, t } = useLanguage();
  const { addXp, addNotification } = useApp();
  const isAr = uiLang === "ar";

  // Mode Selection: 'ds' (Data Structures) or 'sort' (Sorting Algorithms)
  const [mode, setMode] = useState("ds");

  // DS State
  const [dsType, setDsType] = useState("stack"); // stack, queue, array
  const [dsList, setDsList] = useState([12, 45, 78]);
  const [inputValue, setInputValue] = useState("");

  // Sorting State
  const [sortAlgo, setSortAlgo] = useState("bubble"); // bubble, selection
  const [arr, setArr] = useState([]);
  const [sortingIndices, setSortingIndices] = useState([]); // [i, j]
  const [sortedIndices, setSortedIndices] = useState([]);
  const [isSorting, setIsSorting] = useState(false);

  // Initialize sorting array
  useEffect(() => {
    generateRandomArray();
  }, []);

  const generateRandomArray = () => {
    if (isSorting) return;
    const newArr = [];
    for (let i = 0; i < 15; i++) {
      newArr.push(Math.floor(Math.random() * 85) + 15);
    }
    setArr(newArr);
    setSortingIndices([]);
    setSortedIndices([]);
  };

  // Data Structures handlers
  const handleDsAdd = () => {
    if (!inputValue.trim()) return;
    const numVal = parseInt(inputValue);
    if (isNaN(numVal)) return;

    if (dsType === "stack") {
      // Push (adds to end)
      setDsList(prev => [...prev, numVal]);
      addNotification("success", isAr ? "تم إدخال قيمة للمكدس (Push)!" : "Value pushed onto Stack!");
    } else if (dsType === "queue") {
      // Enqueue (adds to end)
      setDsList(prev => [...prev, numVal]);
      addNotification("success", isAr ? "تم إدخال قيمة لليسر (Enqueue)!" : "Value enqueued!");
    } else {
      // Array append
      setDsList(prev => [...prev, numVal]);
    }
    setInputValue("");
    addXp(5);
  };

  const handleDsRemove = () => {
    if (dsList.length === 0) return;
    if (dsType === "stack") {
      // Pop (removes from end)
      const popped = dsList[dsList.length - 1];
      setDsList(prev => prev.slice(0, -1));
      addNotification("warning", isAr ? `تم سحب القيمة (${popped}) من المكدس!` : `Popped value (${popped}) from Stack!`);
    } else if (dsType === "queue") {
      // Dequeue (removes from start)
      const dequeued = dsList[0];
      setDsList(prev => prev.slice(1));
      addNotification("warning", isAr ? `تم خروج القيمة (${dequeued}) من اليسر!` : `Dequeued value (${dequeued})!`);
    } else {
      // Array remove last
      setDsList(prev => prev.slice(0, -1));
    }
    addXp(5);
  };

  // Sorting Simulator Loop
  const runBubbleSort = async () => {
    setIsSorting(true);
    let tempArr = [...arr];
    let n = tempArr.length;
    let completed = [];

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isSorting) {
          // check if reset mid-way
        }
        setSortingIndices([j, j + 1]);
        await new Promise(resolve => setTimeout(resolve, 150));

        if (tempArr[j] > tempArr[j + 1]) {
          let temp = tempArr[j];
          tempArr[j] = tempArr[j + 1];
          tempArr[j + 1] = temp;
          setArr([...tempArr]);
        }
      }
      completed.push(n - i - 1);
      setSortedIndices([...completed]);
    }
    setSortedIndices([...Array(n).keys()]);
    setSortingIndices([]);
    setIsSorting(false);
    addXp(25);
    addNotification("success", isAr ? "تم إتمام محاكاة ترتيب الفقاعات!" : "Bubble sort simulation completed!");
  };

  const runSelectionSort = async () => {
    setIsSorting(true);
    let tempArr = [...arr];
    let n = tempArr.length;
    let completed = [];

    for (let i = 0; i < n; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        setSortingIndices([minIdx, j]);
        await new Promise(resolve => setTimeout(resolve, 150));
        if (tempArr[j] < tempArr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        let temp = tempArr[i];
        tempArr[i] = tempArr[minIdx];
        tempArr[minIdx] = temp;
        setArr([...tempArr]);
      }
      completed.push(i);
      setSortedIndices([...completed]);
    }
    setSortingIndices([]);
    setIsSorting(false);
    addXp(25);
    addNotification("success", isAr ? "تم إتمام محاكاة ترتيب الاختيار!" : "Selection sort simulation completed!");
  };

  const handleStartSorting = () => {
    if (sortAlgo === 'bubble') {
      runBubbleSort();
    } else {
      runSelectionSort();
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Eye size={26} style={{ color: 'var(--accent-color)' }} />
            <span>{t('visualizers')}</span>
          </h2>
          <p>{isAr ? "شاهد هياكل البيانات والخوارزميات تتحرك أمامك لتفهم عملها الفعلي في الذاكرة." : "Interact with algorithms and data models in real time to see stack frames and array updates."}</p>
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn" 
            onClick={() => { setMode("ds"); generateRandomArray(); }} 
            style={{ 
              backgroundColor: mode === 'ds' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: mode === 'ds' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            {isAr ? "هياكل البيانات (DS)" : "Data Structures"}
          </button>
          <button 
            className="btn" 
            onClick={() => setMode("sort")} 
            style={{ 
              backgroundColor: mode === 'sort' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: mode === 'sort' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            {isAr ? "خوارزميات الترتيب" : "Sorting Algorithms"}
          </button>
        </div>
      </div>

      {/* Mode 1: Data Structures Visualizer */}
      {mode === 'ds' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Controls bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{isAr ? "اختر الهيكل:" : "Choose Structure:"}</label>
              <select 
                value={dsType} 
                onChange={(e) => { setDsType(e.target.value); setDsList([12, 45, 78]); }}
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '6px 12px', borderRadius: 'var(--radius)' }}
              >
                <option value="stack">{isAr ? "مكدس (Stack - LIFO)" : "Stack (LIFO)"}</option>
                <option value="queue">{isAr ? "يسر/طابور (Queue - FIFO)" : "Queue (FIFO)"}</option>
                <option value="array">{isAr ? "مصفوفة خطية (Array)" : "Linear Array"}</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                className="form-input" 
                style={{ width: '100px', padding: '6px 12px' }}
                placeholder="Value"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleDsAdd} style={{ padding: '6px 12px' }}>
                <Plus size={16} />
                <span>{dsType === 'stack' ? 'Push' : dsType === 'queue' ? 'Enqueue' : 'Insert'}</span>
              </button>
              <button className="btn btn-danger" onClick={handleDsRemove} disabled={dsList.length === 0} style={{ padding: '6px 12px' }}>
                <Minus size={16} />
                <span>{dsType === 'stack' ? 'Pop' : dsType === 'queue' ? 'Dequeue' : 'Delete'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Screen */}
          <div className="visualizer-screen" style={{ height: '300px', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
            {dsType === 'stack' && (
              /* Stack Visual Render */
              <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '8px', border: '3px solid var(--border-color)', borderTop: 'none', width: '150px', padding: '10px', minHeight: '220px', borderRadius: '0 0 10px 10px' }}>
                {dsList.map((val, idx) => (
                  <div 
                    key={idx} 
                    className="ds-node" 
                    style={{ 
                      width: '100%', 
                      height: '40px', 
                      borderRadius: '8px',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      background: 'var(--accent-gradient)'
                    }}
                  >
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            )}

            {dsType === 'queue' && (
              /* Queue Visual Render */
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', borderTop: '3px solid var(--border-color)', borderBottom: '3px solid var(--border-color)', padding: '15px 30px', minWidth: '300px', minHeight: '80px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-20px', fontSize: '0.75rem', color: 'var(--success)' }}>{isAr ? "خروج (Front)" : "Exit (Front)"}</div>
                {dsList.map((val, idx) => (
                  <div key={idx} className="ds-node" style={{ width: '45px', height: '45px' }}>
                    <span>{val}</span>
                  </div>
                ))}
                <div style={{ position: 'absolute', right: '-20px', fontSize: '0.75rem', color: 'var(--accent-color)' }}>{isAr ? "دخول (Rear)" : "Enter (Rear)"}</div>
              </div>
            )}

            {dsType === 'array' && (
              /* Array visual render */
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {dsList.map((val, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div className="ds-node" style={{ width: '45px', height: '45px', borderRadius: '6px' }}>
                      <span>{val}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>[{idx}]</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: Sorting Algorithm Visualizer */}
      {mode === 'sort' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Controls Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{isAr ? "الخوارزمية:" : "Algorithm:"}</label>
              <select 
                value={sortAlgo} 
                onChange={(e) => setSortAlgo(e.target.value)}
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '6px 12px', borderRadius: 'var(--radius)' }}
              >
                <option value="bubble">{isAr ? "ترتيب الفقاعات (Bubble Sort)" : "Bubble Sort"}</option>
                <option value="selection">{isAr ? "ترتيب الاختيار (Selection Sort)" : "Selection Sort"}</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-secondary" onClick={generateRandomArray} disabled={isSorting}>
                <Shuffle size={16} />
                <span>{isAr ? "عشوائي" : "Randomize"}</span>
              </button>
              <button className="btn btn-primary" onClick={handleStartSorting} disabled={isSorting}>
                <Play size={16} fill="currentColor" />
                <span>{isAr ? "ترتيب" : "Start Sort"}</span>
              </button>
            </div>
          </div>

          {/* Interactive array height rendering bars */}
          <div className="visualizer-screen" style={{ height: '320px', alignItems: 'flex-end', justifyContent: 'space-around', backgroundColor: 'var(--bg-primary)', paddingBottom: '2rem' }}>
            {arr.map((val, idx) => {
              const isActive = sortingIndices.includes(idx);
              const isSorted = sortedIndices.includes(idx);
              
              let barColor = 'var(--accent-gradient)';
              if (isActive) barColor = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'; // Orange-Yellow
              if (isSorted) barColor = 'linear-gradient(135deg, #10b981 0%, #059669 100%)'; // Green

              return (
                <div 
                  key={idx} 
                  className="sorting-bar" 
                  style={{ 
                    height: `${val * 2.2}px`, 
                    width: '35px',
                    background: barColor
                  }}
                >
                  <span className="sorting-bar-value" style={{ fontFamily: 'var(--font-mono)' }}>{val}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
