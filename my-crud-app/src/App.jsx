import React, { useState } from 'react';

function App() {
  // --- [상태 관리 (State)] ---
  // Read (조회)를 위한 메인 데이터 상태
  const [items, setItems] = useState([
    { id: 1, text: '리액트 기초 공부하기' },
    { id: 2, text: 'CRUD 게시판 만들기' }
  ]);
  
  // Create (생성)를 위한 입력창 상태
  const [inputValue, setInputValue] = useState('');
  
  // Update (수정)를 위한 상태 (어떤 항목을 수정 중인지, 수정할 텍스트는 무엇인지)
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');

  // --- [C: Create (생성)] ---
  const handleCreate = () => {
    if (inputValue.trim() === '') return; // 빈 값 방지
    
    const newItem = {
      id: Date.now(), // 현재 시간을 고유 ID로 사용
      text: inputValue
    };
    
    // 기존 배열(...)에 새 항목을 추가하여 상태 업데이트
    setItems([...items, newItem]);
    setInputValue(''); // 입력창 초기화
  };

  // --- [D: Delete (삭제)] ---
  const handleDelete = (id) => {
    // 삭제하려는 id와 일치하지 않는 항목들만 남겨서 새로운 배열로 만듦
    setItems(items.filter(item => item.id !== id));
  };

  // --- [U: Update (수정 시작)] ---
  const startEdit = (item) => {
    setEditId(item.id);
    setEditValue(item.text);
  };

  // --- [U: Update (수정 완료)] ---
  const handleUpdate = (id) => {
    // 전체 아이템을 순회하며 수정 중인 id와 일치하면 텍스트를 변경
    setItems(items.map(item => 
      item.id === id ? { ...item, text: editValue } : item
    ));
    setEditId(null); // 수정 모드 종료
    setEditValue('');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>📝 리액트 기본 CRUD 템플릿</h2>

      {/* --- Create UI --- */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="새로운 할 일을 입력"
          style={{ padding: '5px', marginRight: '5px' }}
        />
        <button onClick={handleCreate} style={{ padding: '5px 10px' }}>
          추가
        </button>
      </div>

      {/* --- Read UI --- */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li 
            key={item.id} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              marginBottom: '10px',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            {/* 수정 모드일 때와 일반 모드일 때 보여주는 UI를 다르게 처리 (조건부 렌더링) */}
            {editId === item.id ? (
              // Update UI (수정 중)
              <div style={{ flexGrow: 1 }}>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  style={{ padding: '5px', marginRight: '5px' }}
                />
                <button onClick={() => handleUpdate(item.id)}>저장</button>
                <button onClick={() => setEditId(null)}>취소</button>
              </div>
            ) : (
              // Normal UI (기본 조회)
              <>
                <span style={{ flexGrow: 1 }}>{item.text}</span>
                <button onClick={() => startEdit(item)} style={{ marginRight: '5px' }}>
                  수정
                </button>
                <button onClick={() => handleDelete(item.id)}>
                  삭제
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
