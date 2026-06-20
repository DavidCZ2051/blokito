import * as Blockly from "blockly";

Blockly.defineBlocksWithJsonArray([
  {
    type: "dht11_create",
    message0: "sensor at pin %1",
    style: "dht11_blocks",
    args0: [
      {
        type: "field_number",
        name: "PIN",
        value: 0,
        min: 0,
      },
    ],
    output: "DHT11Sensor",
    tooltip: "Create a DHT11 sensor at the specified pin",
  },
  {
    type: "dht11_read",
    message0: "DHT11 read data from %1",
    style: "dht11_blocks",
    args0: [
      {
        type: "input_value",
        name: "SENSOR",
        check: "DHT11Sensor",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: "Read temperature and humidity from DHT11 sensor",
  },
  {
    type: "dht11_get_temperature",
    message0: "get temperature from %1",
    style: "dht11_blocks",
    args0: [
      {
        type: "input_value",
        name: "SENSOR",
        check: "DHT11Sensor",
      },
    ],
    output: "Number",
    tooltip: "Get temperature from DHT11 sensor",
  },
  {
    type: "dht11_get_humidity",
    message0: "get humidity from %1",
    style: "dht11_blocks",
    args0: [
      {
        type: "input_value",
        name: "SENSOR",
        check: "DHT11Sensor",
      },
    ],
    output: "Number",
    tooltip: "Get humidity from DHT11 sensor",
  },
]);
