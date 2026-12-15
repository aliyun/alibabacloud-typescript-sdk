// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryContextModelRequest extends $dara.Model {
  /**
   * @remarks
   * The SPL query statement. This parameter is required and cannot be an empty string. Otherwise, a 400 error is returned. It uses .umodel as the data source to query the element definitions of the model. Pipeline operations such as where, project, and limit are supported. Example: .umodel | where kind = \"log_set\" | limit 50.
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

