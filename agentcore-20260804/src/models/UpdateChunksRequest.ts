// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateChunksRequestBodyChunks extends $dara.Model {
  /**
   * @remarks
   * The logical sequence number of the chunk within the asset, starting from 1. This number must be returned together with the chunkToken of the item.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  chunkSeq?: number;
  /**
   * @remarks
   * The chunk token returned by the query. Pass this value back as is. If the token has expired at the start of the request, Chunk.VersionConflict is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * ct-0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  chunkToken?: string;
  /**
   * @remarks
   * Specifies whether to enable the chunk. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * Only the published results determined at the start of the request are modified. Indexes are synchronized asynchronously, and retrieval may experience brief delays.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      chunkSeq: 'chunkSeq',
      chunkToken: 'chunkToken',
      enabled: 'enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkSeq: 'number',
      chunkToken: 'string',
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksRequestBody extends $dara.Model {
  /**
   * @remarks
   * The list of chunks. 1 to 100 items are supported, and chunkSeq must be unique. All tokens are validated and write targets are fixed based on the published results read at the start of the request.
   * 
   * This parameter is required.
   */
  chunks?: UpdateChunksRequestBodyChunks[];
  static names(): { [key: string]: string } {
    return {
      chunks: 'chunks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunks: { 'type': 'array', 'itemType': UpdateChunksRequestBodyChunks },
    };
  }

  validate() {
    if(Array.isArray(this.chunks)) {
      $dara.Model.validateArray(this.chunks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateChunksRequest extends $dara.Model {
  /**
   * @remarks
   * A maximum of 100 items within the same asset.
   * 
   * This parameter is required.
   */
  body?: UpdateChunksRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UpdateChunksRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

