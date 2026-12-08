/**
 * 1. 입력창, 저장 버튼, 초기화 버튼을 만드세요.
2. 화면이 처음 나타나면 입력창에 자동으로 포커스가 갑니다.
3. 저장을 누르면 입력한 닉네임이 입력창 아래에 표시됩니다.
4. 앞뒤 공백을 제거했을 때 빈 문자열이면 저장 버튼을 비활성화하세요.
5. 저장 후 입력 내용을 바꿔도 저장된 닉네임은 유지됩니다.
6. 초기화를 누르면 입력 내용과 저장된 닉네임이 모두 지워지고, 입력창에 포커스가 갑니다.
처음에는 저장된 닉네임 대신 아직 닉네임이 없습니다를 표시하세요.
 */

import { useState, useRef, useEffect } from 'react';

type NickName = string;

export default function NicknameForm() {
  const [nickName, setNickName] = useState<NickName>('');
  const [nickNameList, setNickNameList] = useState<NickName[]>([]);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const handleSave = () => {
    setNickNameList((prev) => [...prev, nickName]);
    setNickName('');
  };

  const handleReset = () => {
    setNickName('');
    setNickNameList([]);
    ref.current?.focus();
  };

  return (
    <section>
      <h1>닉네임 설정</h1>
      <input
        aria-label="닉네임"
        ref={ref}
        onChange={(event) => setNickName(event.target.value)}
        value={nickName}
      />
      <button onClick={handleSave} disabled={nickName.trim() === ''}>
        저장
      </button>
      <button onClick={handleReset}>초기화</button>
      {nickNameList.length === 0 ? (
        <p>아직 닉네임이 없습니다</p>
      ) : (
        nickNameList.map((nick, index) => <p key={index}>{nick}</p>)
      )}
    </section>
  );
}
