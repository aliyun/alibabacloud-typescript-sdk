import * as $dara from '@darabonba/typescript';
export declare class ListAppPluginConfigsResponseBodyModule extends $dara.Model {
    /**
     * @remarks
     * The business ID.
     *
     * @example
     * WD20250703155602000001
     */
    bizId?: string;
    /**
     * @remarks
     * Specifies whether the plugin is displayed. A value of 1 indicates that the plugin is displayed. This field is not populated in the current plugin configuration query implementation. The example is provided only to illustrate the meaning of the field.
     *
     * @example
     * 1
     */
    display?: number;
    /**
     * @remarks
     * Specifies whether the plugin is enabled. A value of 1 indicates that the plugin is enabled. This field is not populated in the current plugin configuration query implementation. The example is provided only to illustrate the meaning of the field.
     *
     * @example
     * 1
     */
    enabled?: number;
    /**
     * @remarks
     * The extended information.
     *
     * @example
     * {}
     */
    extend?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The creation time. The time is in ISO 8601 format and the time zone is UTC (Z).
     *
     * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
     *
     * @example
     * 2025-10-11T06:25:13Z
     */
    gmtCreateTime?: string;
    /**
     * @remarks
     * The update time. The time is in ISO 8601 format and the time zone is UTC (Z).
     *
     * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
     *
     * @example
     * 2026-05-20T01:59:17.000Z
     */
    gmtModifiedTime?: string;
    /**
     * @remarks
     * The primary key.
     *
     * @example
     * 16257
     */
    id?: number;
    /**
     * @remarks
     * The plugin configuration.
     *
     * @example
     * {}
     */
    pluginConfig?: string;
    /**
     * @remarks
     * The plugin description.
     *
     * @example
     * a simple test plugin
     */
    pluginDesc?: string;
    /**
     * @remarks
     * The plugin ID.
     *
     * @example
     * 1bae9ceaceea432d91c7069fab0dfc02
     */
    pluginId?: string;
    /**
     * @remarks
     * The plugin name.
     *
     * @example
     * tf_testaccapigatewayplugin29311
     */
    pluginName?: string;
    /**
     * @remarks
     * The site name.
     *
     * @example
     * wkweb.cn
     */
    siteName?: string;
    /**
     * @remarks
     * The user ID.
     *
     * @example
     * 123456
     */
    userId?: string;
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
export declare class ListAppPluginConfigsResponseBody extends $dara.Model {
    /**
     * @remarks
     * The detailed reason why access is denied.
     *
     * @example
     * {}
     */
    accessDeniedDetail?: string;
    /**
     * @remarks
     * Specifies whether retries are allowed.
     *
     * @example
     * False
     */
    allowRetry?: boolean;
    /**
     * @remarks
     * The application name. This field is used to query the application with the specified name.
     *
     * @example
     * spring-cloud-b
     */
    appName?: string;
    /**
     * @remarks
     * The dynamic error code.
     *
     * @example
     * ERROR-oo1
     */
    dynamicCode?: string;
    /**
     * @remarks
     * The dynamic error message, which is used to replace the `%s` in the **ErrMessage** response parameter.
     * > If **ErrMessage** returns **The Value of Input Parameter %s is not valid** and **DynamicMessage** returns **DtsJobId**, the specified **DtsJobId** request parameter is invalid.
     *
     * @example
     * SYSTEM_ERROR
     */
    dynamicMessage?: string;
    /**
     * @remarks
     * The returned error parameters.
     */
    errorArgs?: any[];
    /**
     * @remarks
     * The maximum number of entries to return for a single query.
     *
     * Valid values: 10 to 100. Default value: 20.
     *
     * @example
     * 10
     */
    maxResults?: number;
    /**
     * @remarks
     * The task object.
     */
    module?: ListAppPluginConfigsResponseBodyModule[];
    /**
     * @remarks
     * The token that is used to start the next query. If no next query is available, this parameter is empty.
     *
     * @example
     * 0l45bkwM022Dt+rOvPi/oQ==
     */
    nextToken?: string;
    /**
     * @remarks
     * The unique identifier of the request.
     *
     * @example
     * 6C6B99AC-39EC-5350-874C-204128C905E6
     */
    requestId?: string;
    /**
     * @remarks
     * The error code.
     *
     * @example
     * SYSTEM.ERROR
     */
    rootErrorCode?: string;
    /**
     * @remarks
     * The exception message.
     *
     * @example
     * System exception
     */
    rootErrorMsg?: string;
    /**
     * @remarks
     * Specifies whether the request is processed synchronously.
     *
     * @example
     * True
     */
    synchro?: boolean;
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
