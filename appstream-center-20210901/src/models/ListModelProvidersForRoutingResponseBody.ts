// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelProvidersForRoutingResponseBodyDataProviderList extends $dara.Model {
  /**
   * @remarks
   * The display name of the provider.
   * 
   * @example
   * Seedance
   */
  name?: string;
  /**
   * @remarks
   * The provider code used to query candidate models.
   * 
   * @example
   * seedance
   */
  providerName?: string;
  /**
   * @remarks
   * The type of the provider.
   * 
   * @example
   * Managed
   */
  providerType?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      providerName: 'ProviderName',
      providerType: 'ProviderType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      providerName: 'string',
      providerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelProvidersForRoutingResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The additional third-party providers available for the current scenario.
   * 
   * @example
   * [{"ProviderName":"seedance","Name":"Seedance","ProviderType":"Managed"}]
   */
  providerList?: ListModelProvidersForRoutingResponseBodyDataProviderList[];
  static names(): { [key: string]: string } {
    return {
      providerList: 'ProviderList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerList: { 'type': 'array', 'itemType': ListModelProvidersForRoutingResponseBodyDataProviderList },
    };
  }

  validate() {
    if(Array.isArray(this.providerList)) {
      $dara.Model.validateArray(this.providerList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListModelProvidersForRoutingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The candidate results of the current query.
   * 
   * @example
   * {"ProviderList":[{"ProviderName":"seedance","Name":"Seedance","ProviderType":"Managed"}]}
   */
  data?: ListModelProvidersForRoutingResponseBodyData;
  /**
   * @remarks
   * The request ID, which uniquely identifies the request.
   * 
   * @example
   * XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListModelProvidersForRoutingResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

