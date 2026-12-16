// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGitRepositoryLogResponseBody extends $dara.Model {
  /**
   * @remarks
   * The log text segment.
   * 
   * @example
   * example
   */
  logContent?: string;
  /**
   * @remarks
   * The byte offset for the next read.
   * 
   * @example
   * 1
   */
  nextOffset?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of bytes of the current log.
   * 
   * @example
   * 1
   */
  totalLength?: number;
  static names(): { [key: string]: string } {
    return {
      logContent: 'LogContent',
      nextOffset: 'NextOffset',
      requestId: 'RequestId',
      totalLength: 'TotalLength',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logContent: 'string',
      nextOffset: 'number',
      requestId: 'string',
      totalLength: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

