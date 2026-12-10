// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOIDCProvidersRequest extends $dara.Model {
  /**
   * @remarks
   * The marker used to retrieve the remaining results when the response is truncated.
   * 
   * @example
   * EXAMPLE
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of entries to return. If the number of entries exceeds this limit, the response is truncated and the `IsTruncated` parameter is set to `true`.
   *  
   * Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 100
   */
  maxItems?: number;
  static names(): { [key: string]: string } {
    return {
      marker: 'Marker',
      maxItems: 'MaxItems',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItems: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

