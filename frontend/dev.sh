#!/bin/bash

PORT=5500

PID=$(ss -tlnp "sport = :$PORT" | grep -oP '(?<=pid=)[0-9]+')

echo "I am the port : $PID"

if [[ -n "$PID" ]]
then
    echo "Killing the server"
    kill -9 $PID
fi

echo "STARTING THE SERVER AT PORT $PORT"

npm run dev -- -p $PORT