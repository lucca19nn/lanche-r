'use client';

import { Form, Input, Button, message, Alert } from 'antd';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';

export default function LoginPage() {
  const router = useRouter();
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const onFinish = async (valor) => {
    setCarregando(true);''

    try {
      const { data } = await axios.post('/api/login', valor);
      sessionStorage.setItem('usuario', JSON.stringify(data.usuario));
      message.success('Login realizado com sucesso!');
      router.push('/home');
      setCarregando(false);
    } catch (err) {
      setErro('Erro ao conectar com o servidor.');
    }};

  return (
    <div>
      {!erro && (
      <Alert
        message='Erro'
        type='error'
        description={erro}
        closable
        onClose={() => setErro(null)}
      />
      )
    }

    <Form name='login'>
      <Form.Item
        label='login'
        name='login'
        rules={[{ required: true, message: 'Por favor insira seu nome' }]}
        >
          <Input />
      </Form.Item>

      <Form.Item
        label='senha'
        name='senha'
        rules={[{ required: true, message: 'Por favor insira sua senha' }]}
        >
          <Input.Password />
      </Form.Item>
      
      <Form.Item>
        <Button htmlType='submit' >
          Entrar
        </Button>
      </Form.Item>
    </Form>



    </div>
  )
    
}