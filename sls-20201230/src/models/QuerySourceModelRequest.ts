// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySourceModelRequest extends $dara.Model {
  /**
   * @remarks
   * The SPL query statement. This parameter cannot be empty. The data source is fixed to .umodel, which represents all elements in the model of the current project. Use the pipe operator (|) to perform filtering, projection, and limiting. Example: .umodel | where kind = \"log_set\" | limit 50.
   * 
   * This parameter is required.
   * 
   * @example
   * .umodel | where kind = \"log_set\" | limit 50
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      query: 'query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      query: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

