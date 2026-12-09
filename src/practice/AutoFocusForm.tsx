/**
요구사항:
1. 전화번호 — PhoneField
   - 기존처럼 3자리 / 4자리 / 4자리로 입력합니다.
   - 화면이 처음 열리면 앞자리 인풋에 포커스됩니다.
   - 각 칸을 채우면 다음 칸으로 이동합니다.
   - 마지막 4자리를 채우면 onComplete를 호출합니다.
   - 전화번호 상태는 부모가 관리하고, ref 배열은 PhoneField 안에 둡니다.
2. 이름 — NameField
   - 하나의 텍스트 인풋을 가집니다.
   - 부모가 전달한 ref를 실제 인풋에 연결합니다.
   - 이름(3자리)이 입력되면 onComplete를 호출합니다.
   - 빈 이름이면 포커스를 유지합니다.
3. 이메일 — EmailField
   - type="email" 인풋을 가집니다.
   - 부모가 전달한 ref를 실제 인풋에 연결합니다.
   - 마지막 필드이므로 입력 후 포커스를 유지합니다.
4. 부모 — AutoFocusForm
   - 이름과 이메일 인풋의 ref를 관리합니다.
   - 전화번호의 onComplete가 호출되면 이름에 포커스를 줍니다.
   - 이름의 onComplete가 호출되면 이메일에 포커스를 줍니다.
 */

import { useState, useRef, type ComponentPropsWithRef } from 'react';

const fields = [
  { name: 'first', label: '전화번호 앞자리', maxLength: 3 },
  { name: 'middle', label: '전화번호 중간자리', maxLength: 4 },
  { name: 'last', label: '전화번호 끝자리', maxLength: 4 },
];

export default function AutoFocusForm() {
  const [tel, setTel] = useState(() => fields.map(() => ''));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handlePhoneChange = (index: number, value: string) => {
    setTel((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setName(value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <PhoneField
        onChange={handlePhoneChange}
        value={tel}
        onComplete={() => nameRef.current?.focus()}
      />
      <NameField
        value={name}
        ref={nameRef}
        onChange={handleNameChange}
        onComplete={() => emailRef.current?.focus()}
      />
      <EmailField onChange={handleEmailChange} value={email} ref={emailRef} />
    </form>
  );
}

interface PhoneFieldProps {
  value: string[];
  onChange: (index: number, value: string) => void;
  onComplete: () => void;
}

function PhoneField({ value, onChange, onComplete }: PhoneFieldProps) {
  // 포커스를 제어할 ref 선언
  const phoneRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange =
    (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextValue = e.target.value;

      onChange(index, nextValue);

      if (nextValue.length === fields[index].maxLength) {
        if (index === fields.length - 1) {
          onComplete();
        } else {
          phoneRefs.current[index + 1]?.focus();
        }
      }
    };

  return (
    <div>
      {fields.map((field, index) => (
        <label key={field.name}>
          {field.label}
          <input
            autoFocus={index === 0}
            maxLength={field.maxLength}
            ref={(element) => {
              phoneRefs.current[index] = element;
            }}
            value={value[index]}
            onChange={handleChange(index)}
          />
        </label>
      ))}
    </div>
  );
}

type NameFieldProps = ComponentPropsWithRef<'input'> & {
  onComplete: () => void;
};

function NameField({ ref, onChange, onComplete, ...props }: NameFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onChange(e);

    if (e.nativeEvent instanceof InputEvent && e.nativeEvent.isComposing) {
      return;
    }

    if (value.trim().length === 3) {
      onComplete();
    }
  };

  const handleCompositionEnd = (
    e: React.CompositionEvent<HTMLInputElement>,
  ) => {
    const value = e.currentTarget.value;

    if (value.trim().length === 3) {
      onComplete();
    }
  };

  return (
    <label>
      이름
      <input
        {...props}
        type="text"
        maxLength={3}
        ref={ref}
        onChange={handleChange}
        onCompositionEnd={handleCompositionEnd}
      />
    </label>
  );
}

function EmailField({ ref, ...props }: ComponentPropsWithRef<'input'>) {
  return (
    <label>
      이메일
      <input type="email" {...props} ref={ref} />
    </label>
  );
}
