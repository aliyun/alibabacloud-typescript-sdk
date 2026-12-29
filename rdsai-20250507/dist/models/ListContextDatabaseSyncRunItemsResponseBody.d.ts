import * as $dara from '@darabonba/typescript';
export declare class ListContextDatabaseSyncRunItemsResponseBodyDataItemsNodeResult extends $dara.Model {
    /**
     * @remarks
     * Indicates whether the destination node name is inconsistent with the source and is retained. A value of true indicates that the user has modified the name and this run does not overwrite it.
     *
     * @example
     * true
     */
    displayNameConflict?: boolean;
    /**
     * @remarks
     * Indicates whether the destination node location is inconsistent with the source and is retained. A value of true indicates that the user has moved the parent directory of the node and this run does not overwrite it.
     *
     * @example
     * false
     */
    parentConflict?: boolean;
    /**
     * @remarks
     * The ID of the corresponding node, such as a folder or document, in the destination knowledge base.
     *
     * @example
     * ad8c944a-d286-48f1-a6c1-f1693371c0bb
     */
    targetNodeId?: string;
    /**
     * @remarks
     * The destination node type. A value of FOLDER indicates a folder, and FILE indicates a document. This field is returned only when the write operation on the destination side is confirmed.
     *
     * @example
     * FOLDER
     */
    targetNodeType?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class ListContextDatabaseSyncRunItemsResponseBodyDataItems extends $dara.Model {
    /**
     * @remarks
     * The document shard index.
     *
     * @example
     * 0
     */
    artifactIndex?: number;
    /**
     * @remarks
     * The ContextDB document ID.
     *
     * @example
     * cd-as1llqmkol****
     */
    ctxdbDocumentId?: string;
    /**
     * @remarks
     * The fine-grained execution status of the current synchronization item, which indicates the processing result of a single document in this run. Common valid values include uploaded, uploaded-pending-review, upload-accepted, upload-busy, metadata-updating, metadata-updated, migrated, failed, source-failed, replace, warning, deferred, resume, skip, skipped, unsupported, and cancelled.
     *
     * @example
     * uploaded
     */
    decision?: string;
    /**
     * @remarks
     * The aggregated display status of the current synchronization item. Known mappings include success, failure, processing, and skipped. Unknown Decision values are passed through as-is.
     *
     * @example
     * success
     */
    decisionCategory?: string;
    /**
     * @remarks
     * The item type. This field is returned only for source directory node items and is fixed to node. This field is not returned for document items.
     *
     * @example
     * node
     */
    itemKind?: string;
    /**
     * @remarks
     * The number of link hops, which indicates how many levels of intra-document links the document has passed through from the user-selected scope to be brought into the current synchronization. The value starts from 1, and the upper limit is determined by the linkDepth parameter in the datasource config. If the same document is linked by multiple paths, the minimum number of hops is used. Documents within the user-selected scope, including child documents expanded along the folder, are not brought in by links, and null is returned.
     *
     * @example
     * 1
     */
    linkHop?: number;
    /**
     * @remarks
     * The document ID of the source parent document on the source side, which is the previous-hop document that contains the link in its body and brings this document into the current synchronization. This field is returned together with LinkHop. For documents within the user-selected scope, null is returned.
     *
     * @example
     * doc-1234567890
     */
    linkParentProviderDocumentId?: string;
    /**
     * @remarks
     * The stable identifier of the source node, which is the SHA-256 digest of the source node key. The identifier remains the same for the same source directory node across multiple runs.
     *
     * @example
     * bd2d3443092793b588b5f9bb5919e787939de4306cc0839cdd04d0cad579e08d
     */
    nodeItemKey?: string;
    /**
     * @remarks
     * The synchronization result of the source node. This field is returned only when result fields are available. It is not returned in the pending state.
     */
    nodeResult?: ListContextDatabaseSyncRunItemsResponseBodyDataItemsNodeResult;
    /**
     * @remarks
     * The source document ID.
     *
     * @example
     * doc-1234567890
     */
    providerDocumentId?: string;
    /**
     * @remarks
     * The processing reason or failure reason.
     *
     * @example
     * The data source authorization has expired
     */
    reason?: string;
    /**
     * @remarks
     * The size in bytes.
     *
     * @example
     * 1048576
     */
    sizeBytes?: number;
    /**
     * @remarks
     * The source path.
     *
     * @example
     * /R&D documents/Project plan
     */
    sourcePath?: string;
    /**
     * @remarks
     * The source record ID.
     *
     * @example
     * sr-as1llqmkol****
     */
    sourceRecordId?: string;
    /**
     * @remarks
     * The title.
     *
     * @example
     * Project plan
     */
    title?: string;
    /**
     * @remarks
     * The update time.
     *
     * @example
     * 2026-09-23T10:00:00+08:00
     */
    updatedAt?: string;
    /**
     * @remarks
     * The node write status. A value of pending indicates that the write operation on the destination side is not yet confirmed. A value of settled indicates that a conclusion has been reached in this run.
     *
     * @example
     * settled
     */
    writeState?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class ListContextDatabaseSyncRunItemsResponseBodyData extends $dara.Model {
    /**
     * @remarks
     * The data list.
     *
     * @example
     * [{"SourceRecordId":"sr-as1llqmkol****", "ArtifactIndex":0, "ProviderDocumentId":"doc-1234567890", "Title":"Project plan"}]
     */
    items?: ListContextDatabaseSyncRunItemsResponseBodyDataItems[];
    /**
     * @remarks
     * The page number, starting from 1.
     *
     * @example
     * 1
     */
    page?: number;
    /**
     * @remarks
     * The number of entries per page.
     *
     * @example
     * 20
     */
    pageSize?: number;
    /**
     * @remarks
     * The total number of entries.
     *
     * @example
     * 100
     */
    total?: number;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class ListContextDatabaseSyncRunItemsResponseBody extends $dara.Model {
    /**
     * @remarks
     * The error code.
     *
     * @example
     * Example value
     */
    code?: string;
    /**
     * @remarks
     * The returned data.
     */
    data?: ListContextDatabaseSyncRunItemsResponseBodyData;
    /**
     * @remarks
     * The HTTP status code.
     *
     * @example
     * 1
     */
    httpStatusCode?: number;
    /**
     * @remarks
     * The message.
     *
     * @example
     * Example value
     */
    message?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * id-001
     */
    requestId?: string;
    /**
     * @remarks
     * Indicates whether the request is successful.
     */
    success?: boolean;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
