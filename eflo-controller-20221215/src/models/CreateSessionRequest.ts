// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * e01-cn-kvw44e6****
   */
  nodeId?: string;
  /**
   * @remarks
   * The session type of the session package.
   * 
   * @example
   * N Two types:
   * Sol: Serial port-based [default]
   * Assistant: Cloud Assistant-based
   */
  sessionType?: string;
  /**
   * @remarks
   * The start time, which is a 13-digit timestamp.
   * 
   * @example
   * 1669340937156
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      nodeId: 'NodeId',
      sessionType: 'SessionType',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeId: 'string',
      sessionType: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

