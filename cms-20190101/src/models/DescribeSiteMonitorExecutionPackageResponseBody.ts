// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSiteMonitorExecutionPackageResponseBodyDataUrls extends $dara.Model {
  /**
   * @remarks
   * The download link for the packet capture file.
   * 
   * @example
   * https://packet-download.docs.example.com/site-monitor/execution.pcap
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSiteMonitorExecutionPackageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of download links for the packet capture files.
   */
  urls?: DescribeSiteMonitorExecutionPackageResponseBodyDataUrls[];
  static names(): { [key: string]: string } {
    return {
      urls: 'Urls',
    };
  }

  static types(): { [key: string]: any } {
    return {
      urls: { 'type': 'array', 'itemType': DescribeSiteMonitorExecutionPackageResponseBodyDataUrls },
    };
  }

  validate() {
    if(Array.isArray(this.urls)) {
      $dara.Model.validateArray(this.urls);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSiteMonitorExecutionPackageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data returned for the packet capture query, which includes a list of download links for the packet capture files.
   */
  data?: DescribeSiteMonitorExecutionPackageResponseBodyData;
  /**
   * @remarks
   * The ID of the request, which is used to troubleshoot issues.
   * 
   * @example
   * A701C2B3-945D-472A-93CB-5EF617D890AB
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API request was processed successfully. A value of true indicates success, and a value of false indicates failure. The download links for the packet capture files are returned in Data.Urls.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeSiteMonitorExecutionPackageResponseBodyData,
      requestId: 'string',
      success: 'boolean',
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

