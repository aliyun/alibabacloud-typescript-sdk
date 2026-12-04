// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyAutoClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The date of the analysis batch used to find the suggestions to be applied. The format is yyyyMMdd.
   * 
   * This parameter is required.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

