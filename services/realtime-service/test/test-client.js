const { io } = require(
  'socket.io-client',
);

const socket = io(
  'http://localhost:3006',
);

socket.on('connect', () => {
  console.log(
    'Connected:',
    socket.id,
  );

  socket.emit(
    'join_branch',
    'kisii',
  );
});

socket.on(
  'order.created',
  (data) => {
    console.log(
      'Realtime order:',
      data,
    );
  },
);

socket.on(
  'inventory.updated',
  (data) => {
    console.log(
      'Inventory update:',
      data,
    );
  },
);
