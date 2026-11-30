// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SqlStatement extends $dara.Model {
  /**
   * @remarks
   * The statement index.
   * 
   * @example
   * 0
   */
  index?: number;
  /**
   * @remarks
   * The error or status information.
   * 
   * @example
   * SQL execution failed
   */
  message?: string;
  /**
   * @remarks
   * The single SQL script.
   * 
   * @example
   * SELECT * FROM orders;
   */
  sqlScript?: string;
  /**
   * @remarks
   * The statement status.
   * 
   * @example
   * FINISHED
   */
  statusState?: string;
  /**
   * @remarks
   * The statement type (DQL / DML_OR_DDL).
   * 
   * @example
   * DQL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      index: 'index',
      message: 'message',
      sqlScript: 'sqlScript',
      statusState: 'statusState',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      message: 'string',
      sqlScript: 'string',
      statusState: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

