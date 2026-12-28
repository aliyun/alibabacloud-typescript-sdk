// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnqueueCustomEventRequest extends $dara.Model {
  /**
   * @remarks
   * The raw event content to report. Use a non-empty JSON object for a single event, or an array of non-empty JSON objects for batch events. Event fields are transformed according to the mapping rules of the selected event integration.
   * 
   * @example
   * {"type":"ALERT","source":"regression-test","subject":"Regression test event","severity":"WARNING","status":"OCCURRED","data":{"test":true}}
   */
  body?: string;
  /**
   * @remarks
   * Specifies whether to return the transformed event details. Set this parameter to true to verify the field mapping results of the event integration.
   */
  debug?: boolean;
  /**
   * @remarks
   * The request signature. Required if a signature key is configured for the event integration. Concatenate the timestamp, a line feed (
   * ), and the integration signature key in sequence. Calculate the HMAC-SHA256 hash using the key, with the input encoded in UTF-8 and the result encoded in Base64. When appending the signature to the request URL, URL-encode the query parameter value.
   * 
   * @example
   * 4kFwVxOoHHd2sIrATw9l4JMkW3XsQiFfCsSIl9PjM7s=
   */
  sign?: string;
  /**
   * @remarks
   * The timestamp string used for signing. If a signature key is configured for the event integration, pass a timestamp that matches the signature calculation. You can use a Unix timestamp in milliseconds.
   * 
   * @example
   * 1798002000000
   */
  timestamp?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      debug: 'debug',
      sign: 'sign',
      timestamp: 'timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      debug: 'boolean',
      sign: 'string',
      timestamp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

