// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetApiKeyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of logstores that allow write operations.
   */
  allowedStores?: string[];
  /**
   * @remarks
   * The plaintext API key.
   * 
   * @example
   * <apiKey-plaintext>
   */
  apiKey?: string;
  /**
   * @remarks
   * The name of the API key.
   * 
   * @example
   * demo-apikey-001
   */
  apiKeyName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * The value is a UNIX timestamp in milliseconds, which indicates the number of milliseconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1788420000
   */
  createTime?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Enabled / Disabled
   */
  status?: string;
  /**
   * @remarks
   * The update time.
   * 
   * The value is a UNIX timestamp in milliseconds, which indicates the number of milliseconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1788420000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      allowedStores: 'allowedStores',
      apiKey: 'apiKey',
      apiKeyName: 'apiKeyName',
      createTime: 'createTime',
      description: 'description',
      status: 'status',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedStores: { 'type': 'array', 'itemType': 'string' },
      apiKey: 'string',
      apiKeyName: 'string',
      createTime: 'number',
      description: 'string',
      status: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.allowedStores)) {
      $dara.Model.validateArray(this.allowedStores);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

