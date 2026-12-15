// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutWebtrackingRequest extends $dara.Model {
  /**
   * @remarks
   * The list of log entries. Each element is a JSON object that represents a log entry.
   * > **Note** The time of a log entry collected by Web Tracking is the time when the log entry reaches the server. You do not need to specify the __time__ field in each log entry. If this field exists, it is overwritten by the server with the arrival time of the log entry.
   * 
   * This parameter is required.
   */
  logs?: { [key: string]: string }[];
  /**
   * @remarks
   * The source of the log.
   * 
   * This parameter is required.
   * 
   * @example
   * source
   */
  source?: string;
  /**
   * @remarks
   * The tags.
   * 
   * @example
   * {
   * 	"tag1": "value1",
   * 	"tag2": "value2"
   * }
   */
  tags?: { [key: string]: string };
  /**
   * @remarks
   * The topic of the log.
   * 
   * @example
   * topic
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      logs: '__logs__',
      source: '__source__',
      tags: '__tags__',
      topic: '__topic__',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logs: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'string' } },
      source: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      topic: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

