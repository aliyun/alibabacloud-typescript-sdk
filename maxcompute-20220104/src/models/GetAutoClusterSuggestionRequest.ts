// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterSuggestionRequest extends $dara.Model {
  /**
   * @remarks
   * The date of the analysis batch in the yyyyMMdd format. If this parameter is not specified, the latest batch of the corresponding dataset is used.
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

