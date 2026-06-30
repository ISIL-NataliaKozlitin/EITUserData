var myWidget; //widget instance
var aName;
var aSite;
var aHomeURL;
var aWSHomeURL = "https://3dspace-mono9.ssl.imc-grp.com/3dspace";


//Input data
var userName;
var userEmail;
var firstName;
var lastName;
var employeeNumber;
var workingEnvironment;
var collaborativeSpace;
var organization;
var autorization;
var userGroup;
var roles;
var current;

function mAutoSearch(value)
{	
	kendo.ui.progress($("#mainDiv"), true, 0);
	
	let result = value.includes("3DXContent");
	if (result)
	{		
		myWidget.displayData(value);
	}
	else console.log("search problem");
	
	kendo.ui.progress($("#mainDiv"), false, 0);
}

function onMouseEnter(event) {
  event.target.style.border = '3px dashed #719ECE';
}

function onDragEnter(event) {
	if (event.target.id == 'mouseTargetNames')
		return;
	event.target.style.border = '3px dashed #719ECE';
}

function onMouseLeave(event) {
  event.target.style.border = '1px solid #333';
}

function onDragLeave(event) {
	if (event.target.id == 'mouseTargetNames')
		return;
	event.target.style.border = '1px solid #333';
}

function executeWidgetCode()
{
    require([ "DS/WAFData/WAFData", "EITUserData-githup/js/kendo.all.min", "EITUserData-githup/js/apprun"], function( WAFData, kendoPrivate, privatePrefrences)
	{
		privatePrefrences();
		
		//alert(require.toUrl(''));
		//kendo.ui.progress($("#mainDiv"), true, 0);
         myWidget = {
			 
            displayData: function(arrData) {
				
				var tableData = $("#simple-tableview").data("kendoGrid");
				if (tableData)
				{
					//$("#simple-tableview").data("kendoGrid").dataSource.data([]);
					//$("#simple-tableview").data("kendoGrid").destroy();
					tableData.destroy(); // Destroy the existing grid
					$("#simple-tableview").empty(); // Remove old HTML content
				}
				
				/*
				$("#simple-tableview").kendoGrid({
					height: 500,
					sortable: true,
					resizable: true,
					dataSource: {
					  data: arrData
					},
					columns: [
					  { field: "name", title: "User Name" },
					  { field: "first_name", title: "First Name" },
					  { field: "last_name", title: "Last Name" },
					  { field: "email_address", title: "Email" },
					  { field: "employees_number", title: "Employee #" },
					  { field: "working_environment", title: "Working Environment" },
					  { field: "organization", title: "Organization" },
					  { field: "collaborative_space", title: "Collaborative Space" },
					  { field: "autorization", title: "Authorization" },
					  { field: "user_group", title: "User Groups" },
					  { field: "roles", title: "Roles" },
					  { field: "current", title: "Status" }
					]
				  });
				  */
				  
				  $("#simple-tableview").kendoGrid({
					height: 400,
					sortable: true,
					resizable: true,
					dataSource: {
						data: arrData
					},
					dataBound: function () {
						kendo.ui.progress($("#mainDiv"), false);
						widget.body.style.cursor  = 'default'; 
						document.getElementById("simple-tableview").style.visibility = "visible";
						document.getElementById("submitBtn").disabled = false;
						document.getElementById("submitBtn").style.backgroundColor = "#005686";
						document.getElementById("clearBtn").disabled = false;
						document.getElementById("clearBtn").style.backgroundColor = "#005686";
					},
					columns: [
						{ field: "name", title: "User Name" },
						{ field: "first_name", title: "First Name" },
						{ field: "last_name", title: "Last Name" },
						{ field: "email_address", title: "Email" },
						{ field: "employees_number", title: "Employee #" },
						{ field: "working_environment", title: "Working Environment" },
						{
							field: "organization",
							title: "Organization",
							template: function(dataItem) {
								
								const vList = dataItem.organization.split('!');
								let displayData = "<table width='100%'>";
					
								for (var j = 0; j < vList.length; j++) 
								{
									displayData += "<tr><td class='resultTD'>" + vList[j] + "</td><tr/>";
								}
								displayData += "</table>";
								
								return displayData;
							}
						},
						{
							field: "collaborative_space",
							title: "Collaborative Space",
							template: function(dataItem) {
								
								const vList = dataItem.collaborative_space.split('!');
								let displayData = "<table width='100%'>";
					
								for (var j = 0; j < vList.length; j++) 
								{
									displayData += "<tr><td class='resultTD'>" + vList[j] + "</td><tr/>";
								}
								displayData += "</table>";
								
								return displayData;
							}
						},
						{
							field: "autorization",
							title: "Authorization",
							template: function(dataItem) {
								
								const vList = dataItem.autorization.split('!');
								let displayData = "<table width='100%'>";
					
								for (var j = 0; j < vList.length; j++) 
								{
									displayData += "<tr><td class='resultTD'>" + vList[j] + "</td><tr/>";
								}
								displayData += "</table>";
								
								return displayData;
							}
						},
						{
							field: "user_group",
							title: "User Groups",
							template: function(dataItem) {
								
								const vList = dataItem.user_group.split('!');
								let displayData = "<table width='100%'>";
					
								for (var j = 0; j < vList.length; j++) 
								{
									displayData += "<tr><td class='resultTD'>" + vList[j] + "</td><tr/>";
								}
								displayData += "</table>";
								
								return displayData;
							}
						},
						{ field: "roles", title: "Roles" },
						{ field: "current", title: "Status" }
					]
				});
				
			},
			
			/*activateAction: function(iType, iName, iRevision, iVault, mapIMCLibAttributeList, iAction) 
			{
				let vData = '{ "data" : [';
				
				vData += '{ ' +
							' "type": "' + iType + '",' + 
							' "name": "' + iName + '",' + 
							' "revision": "' + iRevision + '",' + 
							' "vault": "' + iVault + '"';
							
				for (const [key, value] of mapIMCLibAttributeList) 
				{
					vData += ',';
					
					var updateValue = document.getElementById(key).value;
					
					vData += ' "' + key + '": "' + updateValue + '"';
				}
				vData += '}';
				
				vData += ']}';
					
				myWidget.updateAttributes(vData);
				
				console.log("Array: " + vData);
			
				//const obj = JSON.parse(vData);
				//console.log("JSON: " + obj.data);
            },*/
			
			
			sendRequestToWS: function() 
			{
				var requestBody = JSON.stringify({
					data: [{
						userName:             userName             || "",
						userEmail:            userEmail            || "",
						firstName:            firstName            || "",
						lastName:             lastName             || "",
						employeeNumber:       employeeNumber       || "",
						workingEnvironment:   workingEnvironment   || "",
						collaborativeSpace:   collaborativeSpace   || "",
						organization:         organization         || "",
						autorization:         autorization         || "",
						userGroup:            userGroup            || "",
						roles:                roles                || "",
						current:              current              || "",
						message:              ""
					}]
				});
				
				var urlWAF = aWSHomeURL + "/resources/eitperson/person/searchPerson";
                console.log(urlWAF);
                console.log(requestBody);
				
				WAFData.authenticatedRequest(urlWAF, {
                   method: "POST",
				   async: true,
				   timeout: 1800000,
                   headers: { "Content-Type": "application/json" },
                   data: requestBody,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlWAF: " + urlWAF)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var users = dataResp.data;
						
						console.log(users);
						myWidget.displayData(users);
                    }
					else {
						kendo.ui.progress($("#mainDiv"), false);
						widget.body.style.cursor = 'default';
						document.getElementById("submitBtn").disabled = false;
						document.getElementById("submitBtn").style.backgroundColor = "#005686";
						document.getElementById("clearBtn").disabled = false;
						document.getElementById("clearBtn").style.backgroundColor = "#005686";
						alert("Person(s) not found");
					}
                   },
                   onFailure: function(error) 
				   {
					   kendo.ui.progress($("#mainDiv"), false);
					   widget.body.style.cursor = 'default';
                       document.getElementById("simple-tableview").style.visibility = "hidden";
					   document.getElementById("submitBtn").disabled = false;
					   document.getElementById("submitBtn").style.backgroundColor = "#005686";
					   document.getElementById("clearBtn").disabled = false;
					   document.getElementById("clearBtn").style.backgroundColor = "#005686";
                       alert("Search problem. Please refresh session or call to administration support")
                   }
                });
            },
			
            onLoadWidget: function() 
			{
				//alert(widget.widgetDomain);
				const end = widget.uwaUrl.indexOf("/EITUserData-githup");
				aHomeURL = widget.uwaUrl.substring(0, end);
				
				$("#userNameTextbox").kendoTextBox({
					size: "small",
					clearButton: true
				});
				
				$("#firstNameTextbox").kendoTextBox({
					size: "small",
					clearButton: true
					/*label: {
					  //content: "First Name",
					  floating: true
					}*/
				  });
				
				$("#lastNameTextbox").kendoTextBox({
					size: "small",
					clearButton: true
				});
				
				$("#emailTextbox").kendoTextBox({
					size: "small",
					clearButton: true
				});
				
				$("#employeeNumberTextbox").kendoTextBox({
					size: "small",
					clearButton: true
				});
				
				var urlWAF = aWSHomeURL + "/resources/modeler/pno/person?current=true&select=collabspaces&select=preferredcredentials";
                console.log(urlWAF);
				
				WAFData.authenticatedRequest(urlWAF, {
				   async: false,
                   method: "GET",
                   //headers: headerWAF,
                   //data: dataWAF,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlWAF: " + urlWAF);
					
					aName = dataResp.name;
					aSite = dataResp.preferredcredentials.collabspace.name;
					
					console.log("person: " + aName);
					console.log("site: " + aSite);
                   },
                   onFailure: function(error) 
				   {
                       kendo.alert("onLoadWidget: Please refresh session or call to administration support");
                   }
                });
				
				var urlOrganization = aWSHomeURL + "/resources/eitvalueset/valueset/details/Organization";
                console.log(urlOrganization);
				
                var methodOrganization = "GET";
                
				WAFData.authenticatedRequest(urlOrganization, {
                   method: methodOrganization,
				   async: false,
                   //headers: headerOrganization,
                   //data: dataOrganization,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlOrganization: " + urlOrganization)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var organizationListFromWS = dataResp.data;
						console.log(organizationListFromWS);
						
						const organizationArray = organizationListFromWS[0].Organization.split('!');
						  
						  var list = {
							  data: organizationArray.map(function(name, index) {
								return { name: name, id: index + 1 }; // or use any other logic for id
							  })
							};

						  // Initialize the Kendo ComboBox
						  $("#organizationDisplay").kendoComboBox({
							dataSource: list,
							dataTextField: "name",   // The field to display
							dataValueField: "id",    // Optional: the underlying value
							/*label: { 
							  content: "Organization",
							  floating: false 
							},*/
							clearButton: true
						  });
                    }
					else alert("Organization List are empty");
                   },
                   onFailure: function(error) 
				   {
                       //document.getElementById("simple-tableview").style.visibility = "hidden";
                       alert("Call Faillure, wrong Organization List")
                   }
                });
				
				var urlWorkingEnvironment = aWSHomeURL + "/resources/eitvalueset/valueset/details/IMC_Definitions.IMC_WorkingEnvironment";
                console.log(urlWorkingEnvironment);
				
                var methodWorkingEnvironment = "GET";
                
				WAFData.authenticatedRequest(urlWorkingEnvironment, {
                   method: methodWorkingEnvironment,
				   async: false,
                   //headers: headerOrganization,
                   //data: dataOrganization,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlWorkingEnvironment: " + urlWorkingEnvironment)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var urlWorkingEnvironmentListFromWS = dataResp.data;
						console.log(urlWorkingEnvironmentListFromWS);
						
						const workingEnvironmentList = urlWorkingEnvironmentListFromWS[0].IMC_Definitions_IMC_WorkingEnvironment.split('!');
						  
						  var list = {
							  data: workingEnvironmentList.map(function(name, index) {
								return { name: name, id: index + 1 }; // or use any other logic for id
							  })
							};

						  // Initialize the Kendo ComboBox
						  $("#workingEnvironmentDisplay").kendoComboBox({
							dataSource: list,
							dataTextField: "name",   // The field to display
							dataValueField: "id",    // Optional: the underlying value
							/*label: { 
							  content: "Organization",
							  floating: false 
							},*/
							clearButton: true
						  });
                    }
					else alert("Working Environment List are empty");
                   },
                   onFailure: function(error) 
				   {
                       //document.getElementById("simple-tableview").style.visibility = "hidden";
                       alert("Call Faillure, wrong Working Environment List")
                   }
                });
				
				var urlPnOProject = aWSHomeURL + "/resources/eitvalueset/valueset/details/PnOProject";
                console.log(urlPnOProject);
				
                var methodPnOProject = "GET";
                
				WAFData.authenticatedRequest(urlPnOProject, {
                   method: methodPnOProject,
				   async: false,
                   //headers: headerOrganization,
                   //data: dataOrganization,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlProduct: " + urlPnOProject)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var urlPnOProjectListFromWS = dataResp.data;
						console.log(urlPnOProjectListFromWS);
						
						const PnOProjectList = urlPnOProjectListFromWS[0].PnOProject.split('!');
						  
						  var list = {
							  data: PnOProjectList.map(function(name, index) {
								return { name: name, id: index + 1 }; // or use any other logic for id
							  })
							};

						  // Initialize the Kendo ComboBox
						  $("#collaborativeSpaceDisplay").kendoComboBox({
							dataSource: list,
							dataTextField: "name",   // The field to display
							dataValueField: "id",    // Optional: the underlying value
							/*label: { 
							  content: "Organization",
							  floating: false 
							},*/
							clearButton: true
						  });
                    }
					else alert("Role List are empty");
                   },
                   onFailure: function(error) 
				   {
                       //document.getElementById("simple-tableview").style.visibility = "hidden";
                       alert("Call Faillure, wrong Role List")
                   }
                });
				
				var urlProduct = aWSHomeURL + "/resources/eitvalueset/valueset/details/Product";
                console.log(urlProduct);
				
                var methodProduct = "GET";
                
				WAFData.authenticatedRequest(urlProduct, {
                   method: methodProduct,
				   async: false,
                   //headers: headerOrganization,
                   //data: dataOrganization,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlProduct: " + urlProduct)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var urlProductListFromWS = dataResp.data;
						console.log(urlProductListFromWS);
						
						const ProductList = urlProductListFromWS[0].Product.split('!');
						  
						  var list = {
							  data: ProductList.map(function(name, index) {
								return { name: name, id: index + 1 }; // or use any other logic for id
							  })
							};

						  // Initialize the Kendo ComboBox
						  $("#productDisplay").kendoComboBox({
							dataSource: list,
							dataTextField: "name",   // The field to display
							dataValueField: "id",    // Optional: the underlying value
							/*label: { 
							  content: "Organization",
							  floating: false 
							},*/
							clearButton: true
						  });
                    }
					else alert("Role List are empty");
                   },
                   onFailure: function(error) 
				   {
                       //document.getElementById("simple-tableview").style.visibility = "hidden";
                       alert("Call Faillure, wrong Role List")
                   }
                });
				
				var dataResp = {
					data: [
					  { name: "Active", id: 1 },
					  { name: "Inactive", id: 2 }
					]
				  };

			    $("#statusDisplay").kendoComboBox({
					dataSource: dataResp.data,
					dataTextField: "name",   // The field to display
					dataValueField: "id",    // Optional: the underlying value
					/*label: { 
					content: "Organization",
					floating: true 
					},*/
					clearButton: true
				});
				
				$("#statusDisplay").data("kendoComboBox").value(1);
				
				var dataResp = {
					data: [
					  { name: "Author", id: "VPLMProjectAuthor" },
					  { name: "Leader", id: "VPLMProjectLeader" },
					  { name: "Owner", id: "VPLMProjectOwner" },
					  { name: "Administrator", id: "VPLMProjectAdministrator" },
					  { name: "Reader", id: "VPLMViewer" }
					]
				  };

			    $("#roleDisplay").kendoComboBox({
					dataSource: dataResp.data,
					dataTextField: "name",   // The field to display
					dataValueField: "id",    // Optional: the underlying value
					/*label: { 
					content: "Organization",
					floating: true 
					},*/
					clearButton: true
				});
				
				var urlGroup = aWSHomeURL + "/resources/eitvalueset/valueset/details/Group";
                console.log(urlGroup);
				
                var methodGroup = "GET";
                
				WAFData.authenticatedRequest(urlGroup, {
                   method: methodGroup,
				   async: false,
                   //headers: headerOrganization,
                   //data: dataOrganization,
                   type: "json",
                   onComplete: function(dataResp) {

                    console.log("complete urlProduct: " + urlGroup)
					console.log("dataResp.status: " + dataResp.status)

                    if (dataResp.status == true) 
					{
                        var urlGroupListFromWS = dataResp.data;
						console.log(urlGroupListFromWS);
						
						const GroupList = urlGroupListFromWS[0].Group.split('!');
						  
						  var list = {
							  data: GroupList.map(function(name, index) {
								return { name: name, id: index + 1 }; // or use any other logic for id
							  })
							};

						  // Initialize the Kendo ComboBox
						  $("#userGroupDisplay").kendoComboBox({
							dataSource: list,
							dataTextField: "name",   // The field to display
							dataValueField: "id",    // Optional: the underlying value
							/*label: { 
							  content: "Organization",
							  floating: false 
							},*/
							clearButton: true
						  });
                    }
					else alert("Group List are empty");
                   },
                   onFailure: function(error) 
				   {
                       //document.getElementById("simple-tableview").style.visibility = "hidden";
                       alert("Call Faillure, wrong Group List")
                   }
                });
				  
				$(document).on("keyup", function(e) {
					if (e.key === "Enter" && !document.getElementById("submitBtn").disabled) {
						submitData();
					}
				});
			  
			},

            onSearchWidget: function(searchQuery) {
                var arrResult = [];
                for (var i = 0; i < myWidget.dataFull.length; i++) {
                   var objData = myWidget.dataFull[i];
                   if (objData.first_name.indexOf(searchQuery) !== -1 || objData.last_name.indexOf(searchQuery) !== -1) {
                       arrResult.push(objData);
                   }
                }
                myWidget.displayData(arrResult);
            },

            onResetSearchWidget: function() {
                myWidget.displayData(myWidget.dataFull);
            }
        };

        widget.addEvent("onLoad", myWidget.onLoadWidget);
        widget.addEvent("onSearch", myWidget.onSearchWidget);
        widget.addEvent("onResetSearch", myWidget.onResetSearchWidget);
		widget.addEvent("onRequestToWS", myWidget.sendRequestToWS);
		widget.addEvent("onDisplayData", myWidget.displayData);
		//widget.addEvent("onActivateAction", myWidget.activateAction);
    });
}

function submitData() 
{
	widget.body.style.cursor  = 'wait'; 
	document.getElementById("simple-tableview").style.visibility = "hidden";
	document.getElementById("submitBtn").disabled = true;
	document.getElementById("submitBtn").style.backgroundColor = "#b3b3b3";
	document.getElementById("clearBtn").disabled = true;
	document.getElementById("clearBtn").style.backgroundColor = "#b3b3b3";
	kendo.ui.progress($("#mainDiv"), true);
	
	var textbox = $("#userNameTextbox").data("kendoTextBox");
	userName = textbox.value();
	
	textbox = $("#emailTextbox").data("kendoTextBox");
	userEmail = textbox.value();
	
	textbox = $("#firstNameTextbox").data("kendoTextBox");
	firstName = textbox.value();
	
	textbox = $("#lastNameTextbox").data("kendoTextBox");
	lastName = textbox.value();
	
	textbox = $("#employeeNumberTextbox").data("kendoTextBox");
	employeeNumber = textbox.value();
	
	var combobox = $("#workingEnvironmentDisplay").data("kendoComboBox");
	//workingEnvironment = combobox.value(); //id
	var item = combobox.dataItem();
	if (item == undefined)
		workingEnvironment = "";
	else workingEnvironment = item.name; //item.id
	
	combobox = $("#collaborativeSpaceDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		collaborativeSpace = "";
	else collaborativeSpace = item.name; //item.id
	
	combobox = $("#organizationDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		organization = "";
	else organization = item.name; //item.id
	
	combobox = $("#roleDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		autorization = "";
	else autorization = item.name; //item.id
	
	combobox = $("#userGroupDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		userGroup = "";
	else userGroup = item.name; //item.id
	
	combobox = $("#productDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		roles = "";
	else roles = item.name; //item.id
	
	combobox = $("#statusDisplay").data("kendoComboBox");
	item = combobox.dataItem();
	if (item == undefined)
		current = "";
	else current = item.name; //item.id
	
    if(!userName && !userEmail && !firstName && !lastName && !employeeNumber && !workingEnvironment && !collaborativeSpace && !organization && !autorization && !userGroup && !roles && !current)
    {
		kendo.ui.progress($("#mainDiv"), false);
		widget.body.style.cursor = 'default';
		document.getElementById("simple-tableview").style.visibility = "visible";
		document.getElementById("submitBtn").disabled = false;
		document.getElementById("submitBtn").style.backgroundColor = "#005686";
		document.getElementById("clearBtn").disabled = false;
		document.getElementById("clearBtn").style.backgroundColor = "#005686";
        alert("Please enter data for user search");
    }
    else 
	{
		if (!userName)
			userName = "";
		if (!userEmail)
			userEmail = "";
		if (!firstName)
			firstName = "";
		if (!lastName)
			lastName = "";
		if (!employeeNumber)
			employeeNumber = "";
		if (!workingEnvironment)
			workingEnvironment = "";
		if (!collaborativeSpace)
			collaborativeSpace = "";
		if (!organization)
			organization = "";
		if (!autorization)
			autorization = "";
		if (!userGroup)
			userGroup = "";
		if (!roles)
			roles = "";
		if (!current)
			current = "";
		
		myWidget.sendRequestToWS();
	}	
}

function clearData() 
{
	document.getElementById("simple-tableview").style.visibility = "hidden";
	
	var textbox = $("#userNameTextbox").data("kendoTextBox");
	textbox.value("");
	
	textbox = $("#emailTextbox").data("kendoTextBox");
	textbox.value("");
	
	textbox = $("#firstNameTextbox").data("kendoTextBox");
	textbox.value("");
	
	textbox = $("#lastNameTextbox").data("kendoTextBox");
	textbox.value("");
	
	textbox = $("#employeeNumberTextbox").data("kendoTextBox");
	textbox.value("");
	
	$("#workingEnvironmentDisplay").data("kendoComboBox").value("");
	$("#collaborativeSpaceDisplay").data("kendoComboBox").value("");
	$("#organizationDisplay").data("kendoComboBox").value("");
	$("#roleDisplay").data("kendoComboBox").value("");
	$("#userGroupDisplay").data("kendoComboBox").value("");
	$("#productDisplay").data("kendoComboBox").value("");
	$("#statusDisplay").data("kendoComboBox").value(1); // Active
}