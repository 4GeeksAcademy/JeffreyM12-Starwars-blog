import { element } from "prop-types";

export const initialStore=()=>{
  return{
    message: null,
    todos: [
      // {
      //   id: 1,
      //   title: "Make the bed",
      //   background: null,
      // },
      // {
      //   id: 2,
      //   title: "Do my homework",
      //   background: null,
      // }
    ] , favorites: []
  }
}

// to store favorites
// toggle favorites

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    // case 'add_favorites':
    //   const payload = action.payload
    //   const newFavoritesList = [...store.favorites , payload]
    //   return {
    //     ...store,
    //     favorites: newFavoritesList
    //   }
    // case 'remove_favorites':
    //   const {name} = action.payload
    //   return {
    //     ...store,
    //     favorites: store.favorites.filter((item) => (item.name != name))
    //   }
    case 'TOGGLE_FAVORITES':
      // const {name, uid} = action.payload
      console.log(store.favorites)
      if (store.favorites.find((element) => element.name === action.payload.name)){
        const newFavorites = store.favorites.filter((favorite) => favorite.name !== action.payload.name)
        return {
          ...store,
          favorites: newFavorites
        }
      } else {
        return{
          ...store,
          favorites: [...store.favorites, action.payload]
        }
      }
    default:
      throw Error('Unknown action.');
  }    
}
