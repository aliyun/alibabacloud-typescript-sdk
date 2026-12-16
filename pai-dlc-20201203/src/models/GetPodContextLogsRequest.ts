// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodContextLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The number of preceding log entries to retrieve. Default value: 25. The value must be in the range of [0, 100).
   * 
   * @example
   * 25
   */
  backLines?: number;
  /**
   * @remarks
   * The number of subsequent log entries to retrieve. Default value: 100. The value must be in the range of [0, 100).
   * 
   * @example
   * 25
   */
  forwardLines?: number;
  /**
   * @remarks
   * The ID of the log entry.
   * 
   * @example
   * 4|xxxxxx|x|x%xxxxxx-x
   */
  id?: string;
  /**
   * @remarks
   * The parameter used to determine whether to truncate logs. If IgnoreTruncate is set to false, single log entries longer than a certain threshold in the returned logs are truncated. If IgnoreTruncate is set to true, none of the returned logs are truncated, but the logs may be returned early.
   */
  ignoreTruncate?: boolean;
  /**
   * @remarks
   * The temporary token used for authentication.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*****
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      backLines: 'BackLines',
      forwardLines: 'ForwardLines',
      id: 'Id',
      ignoreTruncate: 'IgnoreTruncate',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backLines: 'number',
      forwardLines: 'number',
      id: 'string',
      ignoreTruncate: 'boolean',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

