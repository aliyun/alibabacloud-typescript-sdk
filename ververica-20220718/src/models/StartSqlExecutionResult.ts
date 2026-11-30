// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartSqlExecutionResult extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the execution is newly created. A value of false indicates that an existing non-terminal execution is reused.
   */
  newlyCreated?: boolean;
  /**
   * @remarks
   * The ID of the SQL execution in UUID format.
   * 
   * @example
   * exec-sql-20250405abc
   */
  sqlExecutionId?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      newlyCreated: 'newlyCreated',
      sqlExecutionId: 'sqlExecutionId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      newlyCreated: 'boolean',
      sqlExecutionId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

