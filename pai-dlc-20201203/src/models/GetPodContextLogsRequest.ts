// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodContextLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The number of log entries to retrieve before the specified log entry. Default value: 25. The value must be in the range of [0, 100).
   * 
   * @example
   * 25
   */
  backLines?: number;
  /**
   * @remarks
   * The number of log entries to retrieve after the specified log entry. Default value: 100. The value must be in the range of [0, 100).
   * 
   * @example
   * 25
   */
  forwardLines?: number;
  /**
   * @remarks
   * The ID of the log.
   * 
   * @example
   * 4|xxxxxx|x|x%xxxxxx-x
   */
  id?: string;
  /**
   * @remarks
   * Specifies whether to ignore log truncation. If this parameter is set to false, single log entries that exceed a specific threshold are truncated in the response. If this parameter is set to true, no log entries are truncated, but the logs may be returned early.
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

