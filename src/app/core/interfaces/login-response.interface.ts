export interface LoginResponseInterface {
  message: string;
  token: string;
  resultado: {
    personal: string;
    cargo: string;
    codigoEmpleado: string;
    usuario: string;
  };
  confirmacion: boolean;
}


/* AQUI EL JSON CON LA RESPUESTA:  {
    "message": "¡Bienvenido!",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NTEzOTI5MzUsImV4cCI6MTc1MTQyODkzNX0.a9CQLaiSh3NtgngqH_aJHHIk7mNDAuIkqh-inO9divw",
    "resultado": {
        "personal": "GILNER, GARCIA",
        "cargo": "ANALISTA PROGRAMADOR",
        "codigoEmpleado": "010146"
    },
    "confirmacion": true
} */ 