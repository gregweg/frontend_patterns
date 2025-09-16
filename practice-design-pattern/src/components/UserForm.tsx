import { FormEvent, useState, useRef } from "react";
export default function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  async function handleSubmit(e: FormEvent) {  
    e.preventDefault();
    const response = await fetch('https://api.example.com/users', {
      method: 'POST',
      body: JSON.stringify({ name, email }),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <p>Name: {name}</p>
      </div>
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <p>Email: {email}</p>
      </div>
      <UserFormItems />
    </form>
  );
}

function UserFormItems() {
  const [isVisible, setIsVisible] = useState(true);
  const [items, setItems] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  
  function addItem() {
    if (inputRef.current && inputRef.current.value) {
      setItems([...items, inputRef.current.value]);
      inputRef.current.value = '';
    }
  }

  function selectItem(item: string) {
    setSelectedItem(item);
  }

  return (
    <>
      <div>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide' : 'Show'} Items
        </button>
        {isVisible && (
          <div>
            <input type="text" ref={inputRef} placeholder="Enter an item" />
            <button onClick={addItem}>Add Item</button>
            <ul>
              {items.map((item, index) => (
                <li key={index} onClick={() => selectItem(item)}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div>
        <p>Selected Item: {selectedItem}</p>
      </div>
    </>
  );
};