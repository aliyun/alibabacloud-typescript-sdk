// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { HttpRouteSystemParameterMapping } from "./HttpRouteSystemParameterMapping";


export class HttpRouteSystemParameters extends $dara.Model {
  /**
   * @remarks
   * The mappings written to the headers of backend requests.
   */
  headerParameters?: HttpRouteSystemParameterMapping[];
  /**
   * @remarks
   * The mappings written to the query parameters of backend requests.
   */
  queryParameters?: HttpRouteSystemParameterMapping[];
  static names(): { [key: string]: string } {
    return {
      headerParameters: 'headerParameters',
      queryParameters: 'queryParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headerParameters: { 'type': 'array', 'itemType': HttpRouteSystemParameterMapping },
      queryParameters: { 'type': 'array', 'itemType': HttpRouteSystemParameterMapping },
    };
  }

  validate() {
    if(Array.isArray(this.headerParameters)) {
      $dara.Model.validateArray(this.headerParameters);
    }
    if(Array.isArray(this.queryParameters)) {
      $dara.Model.validateArray(this.queryParameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

