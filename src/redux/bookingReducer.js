import { BOOKING, DELETE } from './actionTypes';

const initialState = {
  data: [],
};

const bookingReducer = (state = initialState, action) => {
  switch (action.type) {
    case BOOKING:
      // eslint-disable-next-line no-case-declarations
      const newData = [...state.data];
      newData.push(action.payload);
      return { data: newData };

    //   return [...state, action.payload];
    // case DELETE:
    // // eslint-disable-next-line no-case-declarations
    // const filteredData = state.data.filter((b) => b.id !== action.payload);

    // return { data: filteredData };

    case DELETE:
      return {
        data: state.data.filter((b) => b.id !== action.payload),
      };

    default:
      return state;
  }
};

export default bookingReducer;
