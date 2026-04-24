export const initialStore = () => {
  return {
    message: null,
    token: localStorage.getItem("token") || null,
    user: JSON.parse(localStorage.getItem("user")) || null 


  }
}


export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'set_hello':
      return {
        ...store,
        message: action.payload
      };
      
    case 'add_task':
      const { id, color } = action.payload
      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };



    case 'set_token':                           
      localStorage.setItem("token", action.payload);
      return {
        ...store,
        token: action.payload
      };


      
    case 'remove_token':                           
      localStorage.removeItem("token");
       localStorage.removeItem("user");
      return {
        ...store,
        token: null
      };

      case 'set_auth':                           
  localStorage.setItem("token", action.payload.token);
    localStorage.setItem("user", JSON.stringify(action.payload.user));

  return {
    ...store,
    token: action.payload.token,
    user: action.payload.user
    
  };

    default:
      throw Error('Unknown action.');
  }    
}