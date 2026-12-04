// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateOdpsCatalogRequest extends $dara.Model {
  /**
   * @remarks
   * The request body to forward to the catalog. If the target API operation accepts JSON, serialize the JSON object into a string. You can omit this parameter when querying the list of semantic models.
   * 
   * @example
   * {"description":"Sales analysis semantic model"}
   */
  body?: string;
  /**
   * @remarks
   * The additional request headers to forward to the catalog. The key is the header name and the value is the corresponding string.
   * 
   * @example
   * {"Accept":"application/json"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The HTTP method to forward to the catalog. Specify GET, POST, PUT, DELETE, or PATCH based on the target API operation.
   * 
   * This parameter is required.
   * 
   * @example
   * GET
   */
  method?: string;
  /**
   * @remarks
   * The path of the target catalog API operation, which starts with /api/catalog/v1alpha/. Place query parameters in searchParams.
   * 
   * This parameter is required.
   * 
   * @example
   * /api/catalog/v1alpha/namespaces/1234567890123456/semanticSpecs
   */
  pathName?: string;
  /**
   * @remarks
   * The query parameters to forward to the catalog. The key is the parameter name and the value is passed as a string, such as setting pageSize to "20".
   * 
   * @example
   * {"pageSize":"20"}
   */
  searchParams?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      headers: 'headers',
      method: 'method',
      pathName: 'pathName',
      searchParams: 'searchParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      method: 'string',
      pathName: 'string',
      searchParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    if(this.searchParams) {
      $dara.Model.validateMap(this.searchParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

