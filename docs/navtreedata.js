/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "Squid Web Cache", "index.html", [
    [ "Squid Developer Programming Guide", "index.html", "index" ],
    [ "Message IDs and gists for cache_log_message", "ControlledCacheLogMessages.html", null ],
    [ "Coding and Other Conventions used in Squid", "Conventions.html", [
      [ "Code Conventions", "Conventions.html#Coding", null ],
      [ "Fixed Width types", "Conventions.html#FWT", null ],
      [ "Documentation Conventions", "Conventions.html#Documentation", [
        [ "API vs Internal Component Commenting", "Conventions.html#CommentComponents", null ],
        [ "Function/Method Comments", "Conventions.html#FunctionComments", [
          [ "Function Parameters", "Conventions.html#PARAM", null ],
          [ "Return Values", "Conventions.html#RETVAL", null ],
          [ "Function Actions / Internal Flows", "Conventions.html#FLOW", null ]
        ] ]
      ] ]
    ] ],
    [ "Flow of a Typical Request", "05_TypicalRequestFlow.html", null ],
    [ "Delay Pools", "10_DelayPools.html", [
      [ "Introduction", "10_DelayPools.html#DelayPoolsIntro", null ],
      [ "Extending Delay Pools", "10_DelayPools.html#ExtendingDelayPools", null ],
      [ "Neat things that could be done.", "10_DelayPools.html#NeatExtensions", null ]
    ] ],
    [ "Callback Data Allocator API", "CBDATA.html", [
      [ "Introduction", "CBDATA.html#CbDataIntro", null ],
      [ "Examples", "CBDATA.html#Examples", [
        [ "Asynchronous operation without cbdata, showing why cbdata is needed", "CBDATA.html#AsyncOpWithoutCBDATA", null ],
        [ "Asynchronous operation with cbdata", "CBDATA.html#AsyncOpWithCBDATA", null ],
        [ "Asynchronous operation cancelled by cbdata", "CBDATA.html#AsynchronousOpCancelledByCBDATA", null ],
        [ "Adding a new cbdata registered type", "CBDATA.html#AddingCBDATAType", null ]
      ] ]
    ] ],
    [ "Deprecated List", "deprecated.html", null ],
    [ "Topics", "topics.html", "topics" ],
    [ "Namespaces", "namespaces.html", [
      [ "Namespace List", "namespaces.html", "namespaces_dup" ],
      [ "Namespace Members", "namespacemembers.html", [
        [ "All", "namespacemembers.html", "namespacemembers_dup" ],
        [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
        [ "Variables", "namespacemembers_vars.html", null ],
        [ "Typedefs", "namespacemembers_type.html", null ],
        [ "Enumerations", "namespacemembers_enum.html", null ],
        [ "Enumerator", "namespacemembers_eval.html", "namespacemembers_eval" ]
      ] ]
    ] ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", "functions_dup" ],
        [ "Functions", "functions_func.html", "functions_func" ],
        [ "Variables", "functions_vars.html", "functions_vars" ],
        [ "Typedefs", "functions_type.html", "functions_type" ],
        [ "Enumerations", "functions_enum.html", null ],
        [ "Enumerator", "functions_eval.html", "functions_eval" ],
        [ "Related Symbols", "functions_rela.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ],
      [ "File Members", "globals.html", [
        [ "All", "globals.html", "globals_dup" ],
        [ "Functions", "globals_func.html", "globals_func" ],
        [ "Variables", "globals_vars.html", "globals_vars" ],
        [ "Typedefs", "globals_type.html", "globals_type" ],
        [ "Enumerations", "globals_enum.html", null ],
        [ "Enumerator", "globals_eval.html", "globals_eval" ],
        [ "Macros", "globals_defs.html", "globals_defs" ]
      ] ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"05_TypicalRequestFlow.html",
"BlockingDiskIOModule_8cc.html",
"ChildConfig_8h.html",
"DestinationIp_8h_source.html",
"FdNotes_8h.html#a08603c9424a847b7951bb043ed92c6d7a94a6de559e17ce534c152883d7b58663",
"Handshake_8cc.html#a7031a15e600053e581873d90c6eb91bbaa7a7b1bc7de10e0151d537436ceec840",
"HttpRepHeader_8h.html",
"Ip_8h.html",
"MemMap_8h.html#ac26c0635c684f54f31cd2dc45b22a458",
"ModXact_8h.html",
"ProtocolData_8h_source.html",
"RegisteredHeaders_8h.html#a92faa3c60e0b457c167759389ae061a4ad23319896f9f1a94c38b04a6bb12c7ab",
"ServiceGroups_8h.html",
"StoreFileSystem_8cc_source.html",
"TimeData_8cc.html#a9912017b1769ab268c9486ab56369949",
"access__log_8h.html",
"aiops__win32_8cc.html#a15358a80518e6c3b611d7abfad55d7cb",
"auth_2negotiate_2Config_8cc.html#ade059e240d6c961337fc74c663245596",
"autoconf_8h.html#aa00de30c5f809c3108142ff04a9e6361",
"basic__ldap__auth_8cc.html#abf47b7bb5d2b7adae2c4e5d7c78ccc60",
"cache__cf_8cc.html#a90335d1a311b1dadb9784d013cb11bd0",
"cf__gen_8cc.html#a842ed03f27719bc87666bfd1f75415b8",
"classACLEui64.html#a993910f5587604c5796811fe40fa61a0",
"classACLHierCodeData.html#aa48222bdac97eeae5826e26a5e98086c",
"classACLRandom.html#a78e2650694f438a003e8ff04789653d5",
"classAclDenyInfoList.html#a46667b72406565bd0ba9526495c4836a",
"classAcl_1_1AnnotateClientCheck.html#a57b7c0b41f1ee54da42e035222575086",
"classAcl_1_1AnyOf.html#a8e15988b55b89eac52e14783bdbb7a62",
"classAcl_1_1ClientCertificateCheck.html#ac401153bf3cfe2efd6166720def71c66",
"classAcl_1_1DestinationDomainCheck.html#aa183964d8138c93d383389d617a5ef91",
"classAcl_1_1HttpReqHeaderCheck.html#a57b7c0b41f1ee54da42e035222575086",
"classAcl_1_1MyPortNameCheck.html#a3487939f5205e498d21d4450abc713f5",
"classAcl_1_1Option.html#ad0e144545ac3ec583e4049f0cb496324a004cba9648a7cf1a7fe8a01b2d7053f1",
"classAcl_1_1PeerNameCheck.html#a3cc400c3de702cd6ae4c156054f53fa1",
"classAcl_1_1ServerCertificateCheck.html#a3487939f5205e498d21d4450abc713f5",
"classAcl_1_1SourceDomainCheck.html#af4b5eed40ae09927477a0c575d81b13d",
"classAcl_1_1Tree.html#a3cc400c3de702cd6ae4c156054f53fa1",
"classAcl_1_1UrlPathCheck.html#a17f1763571d34f265cf841832bee2a69",
"classAdaptation_1_1Answer.html#af77e5290a9f5573f432692b749bec61e",
"classAdaptation_1_1Ecap_1_1Config.html#a7a05ad09df9c2cb6587b73ed62fb37f0",
"classAdaptation_1_1Ecap_1_1ServiceConfig.html#a9b1371c7d030b4466febbc048891c5be",
"classAdaptation_1_1Ecap_1_1XactionRep.html#ab71684ebed5f0e890d1555fc0cb59cf6",
"classAdaptation_1_1Icap_1_1ConnWaiterDialer.html#ab6b5f098453301bdcf77a6bbfb2e2a20",
"classAdaptation_1_1Icap_1_1ModXact.html#a4446a48865ea0eea9980eaa1bccff872",
"classAdaptation_1_1Icap_1_1ModXact.html#ae3c0640a776c450f7568c7a3ea4b71c5",
"classAdaptation_1_1Icap_1_1OptXact.html#a343f009dbaebe25be5d5a86ff2d5bdfd",
"classAdaptation_1_1Icap_1_1Options.html#a2dce2f6d605c9e2014ecf54a20ab069c",
"classAdaptation_1_1Icap_1_1ServiceRep.html#aafe7d55c14a697a3860414584cf6ff86",
"classAdaptation_1_1Icap_1_1Xaction.html#a96a8a27351eb7091e9b47946cdffc6b4",
"classAdaptation_1_1Iterator.html#a641fb003b743b02a87d3265241a69e7d",
"classAdaptation_1_1ServiceFilter.html#ada997f6dc11c8124f17f38c713e36bbc",
"classAnyP_1_1PortCfg.html#a321455fdd60573d610de21139accfc68",
"classAppendingStreamBuf.html#ad7ac7601fa28b15fda95f9dd9e56d587",
"classAuth_1_1QueueNode.html#ad1b9b15ddad7666c4eb7fbdc21b6d5f4",
"classBandwidthBucket.html#a95c1e9e1948e947922a1686dcbc93055",
"classBodySink.html#aefd101ddca496c1372f282e0f15229b8",
"classCapturingStoreEntry.html#a0745b88b04fa7c99bd4cf6284967f591",
"classClassCHostPool.html#a4acd698aa6c2d393f9912ebe45894312",
"classClientHttpRequest.html#a53f0bfbec60d40769f21aff66eeaaa79",
"classCommAcceptCbParams.html#ab976d9c63524a2e987da6bdab11e4d3e",
"classComm_1_1ConnOpener.html#a98d67b135b6b75188ae9088769432ea0",
"classComm_1_1TcpAcceptor.html#aa5c08d19aebf56a36f5d887cbd0c2ac8",
"classConnStateData.html#a4cbbc46289185d9b973594b11f7649fa",
"classDebugChannel_1_1Logger.html#a4a3e13688f5f33774044415e63ab58d6",
"classDescriptorSet.html#a5e9b8bd56a8230920673281673cb35d6",
"classDiskdAction.html#a38aec3820b2db09419f639329f3170b3",
"classDns_1_1GoodIpsIterator.html",
"classErrorPageFile.html",
"classFile.html#a00b0cf97fb697db811ba71ea09684fb0",
"classFs_1_1Ufs_1_1StoreFSufs.html#a3b83132f80abc1863f0e3b242b316128",
"classFs_1_1Ufs_1_1UFSSwapDir.html#a88dc7aac5a35bcfd3bcb3f0b6f74e278",
"classFtp_1_1Client.html#a9311ee8ac65056afd36cd45e960c25d9",
"classFtp_1_1Gateway.html#a26068238eb171775fcf80583f5d54dec",
"classFtp_1_1Gateway.html#abe247c57af2723e079c5dcef027a6209",
"classFtp_1_1Relay.html#a5887559757049009e8c2f8a4acbb78d1",
"classFtp_1_1Server.html#a0452329238b5201c25f125bfd39ebd5f",
"classFtp_1_1Server.html#a74c6e12314d91957acc4dbbc610ed8d6",
"classFtp_1_1Server.html#aeeff473d4b7444f702f1402292c48d42",
"classHappyOrderEnforcer.html#a47f29b61a96e828a391bbc67acf1e772",
"classHelper_1_1ReservationId.html#ae541267edfa88e39ec1ca77cdab26f2c",
"classHttpHdrCc.html",
"classHttpHeaderEntry.html#a5a57c58b75b1f8563de3eac23e47eb72",
"classHttpRequestMethod.html#a80079201163e20da3571d0adb9e48916",
"classHttp_1_1HeaderLookupTable__t.html#a0c7183ddf6f023d4c957a6fe66b0b28b",
"classHttp_1_1One_1_1RequestParser.html#a6713c23593fdb12fed2da53f1dcc25f5",
"classHttp_1_1One_1_1Server.html#a49bf6c56e934b45073feea54e341c76d",
"classHttp_1_1One_1_1Server.html#ae1016dacc3ec7df241aaaef910285cdc",
"classHttp_1_1Stream.html#aa048e8258736e6353d61208dffe5735d",
"classIORequestor.html",
"classIp_1_1Address.html#a0d744d3c2188de0158ddfb7c0e28a5d3",
"classIp_1_1Qos_1_1Config.html#ad45a5086eb944936de3956ac67a31d32",
"classIpc_1_1Coordinator.html#a79e3789a0f9e43f981823e5df8f8dae6",
"classIpc_1_1Forwarder.html#ad9cf80cbd43621cd44dc905f9a833527",
"classIpc_1_1Mem_1_1IdSet.html#a92a7ada7db4b3d8a7875ecf1fa9342ca",
"classIpc_1_1Mem_1_1Pointer.html#a94f12680dc578ed593134847ddd59df5",
"classIpc_1_1Port.html",
"classIpc_1_1Response.html#a1986637b68ad753eac1e1547e761c511",
"classIpc_1_1StoreMapCleaner.html#a3bef250b425cb3bae4b21958a729900a",
"classIpc_1_1TypedMsgHdr.html#a324d76c1b070a24b918ad3b152329f73",
"classJobDialer.html#a12991b4e58f7d04b2e2023a804f2cfc0",
"classLog_1_1TcpLogger.html#ab4c1cad79acf223aa5181303f2a08d0c",
"classMemObject_1_1XitTable.html#a8dc456ba96a5d46275b3f8503be7b691",
"classMem_1_1Meter.html#aea194c8fd156ac7384de015ac213c9c6",
"classMgr_1_1ActionWriter.html#a68848ae2e18e0152688289728c763cc7",
"classMgr_1_1Filler.html#a03ff62b66106d28b97b164edbd2c7fad",
"classMgr_1_1IndexAction.html#a318fefc47faa29e35bf7dae2ec5f5347",
"classMgr_1_1Inquirer.html#a7e509e0d17042b4f8ee67a7546713068",
"classMgr_1_1IntervalActionData.html#abf583a00c49587cea62fa420f6983641",
"classMgr_1_1ReconfigureAction.html#ac32322ed65595f6cbe98e230a62e2273",
"classMgr_1_1StoreIoAction.html#ac771bb4009abdcbc084b9b614a8df06a",
"classNeighborTypeDomainList.html",
"classParser_1_1Tokenizer.html",
"classPeerSelector.html#ad615112b4ef56c19ca4931564efacf9c",
"classProxyProtocol_1_1Header.html#ac62eb40fef3de2cb4af4af16d5cdcbcc",
"classRequestFlags.html#acf71a0fdc5234b31ec50cc2d53142377",
"classRock_1_1IoState.html#a5105162c5ce96e8ad73a9e1cf5fbc72e",
"classRock_1_1Rebuild.html#a68848ae2e18e0152688289728c763cc7",
"classRock_1_1SwapDir.html#a8513d4a5c06801984b85e462d07096dc",
"classSBuf.html#ab6d6ff8fe8cff3f27cab6e8cf88eaf06",
"classSecurity_1_1BlindPeerConnector.html#a3e54f4f76aff88d8114e738b68cc23cd",
"classSecurity_1_1FuturePeerContext.html#a1bcd7a2d3801b21e4f09f257438dd82d",
"classSecurity_1_1LockingPointer.html#acad3dfc57f354921a1cdd089591049f0",
"classSecurity_1_1PeerOptions.html#aa3d27da1a2231bafb685873f0a392ad5",
"classServer.html#aa9bb5e6586825daf184b04b1e60339ea",
"classSnmp_1_1Inquirer.html#a4df7c16218f9f9ce43973bcc8a0c5618",
"classSnmp_1_1Var.html#a5bea43ca7168ecce7fc0efad17c8bbba",
"classSquidConfig.html#a57e9c06b9a99354b526a765e5b019c74",
"classSsl_1_1CertValidationMsg.html#a19e111fae9ae60f838d891a3edc800c2",
"classSsl_1_1CertificateDb_1_1Row.html",
"classSsl_1_1ErrorDetailFile.html#adc6d942e258149a7df07b20b49abbc41",
"classSsl_1_1IcapPeerConnector.html#aecff42b981ff624f31c8bd5e75c2a8e7",
"classSsl_1_1ServerBio.html#a37ec61e86cc25fc2dde5d5d49d9e3b32",
"classStderrChannel.html#a68c77c8fe465c61f6f19572bc310fb59",
"classStoreIOState.html#a4a11d3fcc0fd7cec3a8eb4daa4ab4b54",
"classStore_1_1Controller.html#adb00553c8d05b8014f766d8455a81f02",
"classStore_1_1Disks.html#adbaa1e5bef0e159cee17c44e4bedf051",
"classString.html#ae6cee7ae0cdf7e54b4f6b38d0a3460e2",
"classTestHttpRange.html#a29058a2d25d07573e51377f2d16b7907",
"classTestSBuf.html#ac46eca4f6028395767affef8f63fe5af",
"classTransients.html#a9fbf6e347a45dc0293e350626461b54c",
"classUnaryMemFunT.html#add4561d32325a40c05d3b0a779421761",
"classclientReplyContext.html#a309764bf3b36e0af99299869fdba6c24",
"classhash__link.html#aa29082e756a059ff1418681cb3369b18",
"classnetdbExchangeState.html#a95ef594dfbfa992ee0ed056788c7b2ca",
"client__db_8h_source.html",
"comm_8h.html#ae97e0769e7456b0d7287617185a83ebd",
"dir_a709f1c13cdcc3dd32e0e7a9b41904a5.html",
"encrypt_8c.html#a80b0aab3b08444801a50c621e899a463",
"ext__edirectory__userip__acl_8cc.html#a7250d269b712b71f2f0a554c700ca3dc",
"fs__io_8cc_source.html",
"globals_8h.html#ad8717b7e77a2a2aac1d24bd9fd033709",
"group__FileSystems.html",
"heap_8c.html#a37a3b3fadcd41b129ac4cf3278a10ff6",
"http_8cc.html#a83b16a149cf99ca9919696c620d6b2bf",
"lookup__t_8h.html#a5b9bbc54b0caf77e33da07034f9fca8b",
"mswindows_8h.html",
"namespaceFormat.html#a5f11a08efde44e4313dd96e35abda11da3cf5b775c43a3b48ac505c8f67d47f4f",
"namespaceHttp.html#a432f881deb187c726161d6435daec722aab92f6398d5ff3b1b86e87452fa06183",
"namespaceIpc.html#ac6aba9c89c11a49cc07a7d0eb48cef87",
"namespaceSnmp.html",
"negotiate__sspi__auth_8cc.html#ae917e21c55e0915bbdf49c819c6b7e25",
"ntlmauth_8h.html#a9c13c259c319678c7c029889b11d191d",
"peer__userhash_8cc.html",
"redirect_8cc.html#a921e2181035ad12028018280d0eb4052",
"security_2forward_8h.html#a0546c439688af7c5b79b8720e582c6e0",
"snmp__error_8h.html#a3176dd46adbeb52a495e61528eeec01d",
"ssl_2gadgets_8h.html#a461b43d5bb04a3bb990826b943eeeef0",
"store__client_8cc.html#ac002bc6a19ea415a9737f1cdf6630778",
"structDelayTaggedStatsVisitor.html#ac72e0797e8678af312b47a151d72b09d",
"structSecurity_1_1PeerOptions_1_1flags__.html#ad208ff025709dd9260ec35f8afe70555",
"struct__strhdr.html#aa9a93757ad6e4860614e4a1a5713d41e",
"structpingerReplyData.html#a9d74493c31101460735a4d93f65a280b",
"structwccp2__i__see__you__t.html#ae5ae2cc86dd06f9a24f49e3522f8d9a6",
"stub__fde_8cc.html#a77cbbab6aa8dbe35ac16b5d0918ff791",
"support__log_8cc_source.html",
"testSBuf_8cc.html#abceb9b9fa2cb76b38bdfc3cea52e6055",
"tools_8h.html#a440f44a135dccbb7691d4604ee318911",
"wccp2_8cc.html#aa0a659df1f55a7854dd2e2e901328d20"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';