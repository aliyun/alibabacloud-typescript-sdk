// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTablePartitionsResponseBodyDataPartitions extends $dara.Model {
  /**
   * @remarks
   * The creation time of the partition. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  creationTime?: number;
  /**
   * @remarks
   * The last access time of the partition data. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  lastAccessTime?: number;
  /**
   * @remarks
   * The last modification time of the partition metadata. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  lastDDLTime?: number;
  /**
   * @remarks
   * The last modification time of the partition data. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The partition specification.
   * 
   * @example
   * ds=20261101
   */
  partitionSpec?: string;
  /**
   * @remarks
   * The physical storage size of the partition, in bytes.
   * 
   * @example
   * 1024
   */
  physicalSize?: number;
  /**
   * @remarks
   * The logical data size of the partition, in bytes.
   * 
   * @example
   * 1024
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'creationTime',
      lastAccessTime: 'lastAccessTime',
      lastDDLTime: 'lastDDLTime',
      lastModifiedTime: 'lastModifiedTime',
      partitionSpec: 'partitionSpec',
      physicalSize: 'physicalSize',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'number',
      lastAccessTime: 'number',
      lastDDLTime: 'number',
      lastModifiedTime: 'number',
      partitionSpec: 'string',
      physicalSize: 'number',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTablePartitionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor for the next page. An empty value indicates that there are no more pages for the current query.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The number of entries returned on the current page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The list of partitions on the current page.
   */
  partitions?: ListTablePartitionsResponseBodyDataPartitions[];
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      partitions: 'partitions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      partitions: { 'type': 'array', 'itemType': ListTablePartitionsResponseBodyDataPartitions },
    };
  }

  validate() {
    if(Array.isArray(this.partitions)) {
      $dara.Model.validateArray(this.partitions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTablePartitionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The table partitions and pagination information for the current page.
   */
  data?: ListTablePartitionsResponseBodyData;
  /**
   * @remarks
   * The ID of the request. You can use this ID to query request logs and troubleshoot exceptions.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListTablePartitionsResponseBodyData,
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

