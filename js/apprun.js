var aWSHomeURL = "https://3dspace-mono9.ssl.imc-grp.com/3dspace";

define(["DS/WAFData/WAFData"], function (WAFData) {

    //note that there is a getsecuritycontext but ds did not publicly announced it so we won't use it.


    /**
     * get the collabspaces
     */
    function getSecurityLoginUserTypes() {
        
        return new Promise((resolve, reject) => {
			const urlWAF = aWSHomeURL + "/resources/modeler/pno/person?current=true&select=collabspaces&select=preferredcredentials";
			
			WAFData.authenticatedRequest(urlWAF, {
				   async: false,
				   method: "GET",
				   //headers: headerWAF,
				   //data: dataWAF,
				   type: "json",
				   onComplete: function(dataResp) {
					resolve(dataResp);
				   },
				   onFailure: function(error) 
				   {
					   alert("getSecurityLoginUserTypes: Please refresh session or call to administration support")
				   }
				});
        })
    }
    /**
   * 
   * @param {*} userCollabspaces 
   */
    function getSecurityLoginArrayReview(userCollabspaces, defaulteOption) {

		let current = "";
        const options = [];
        userCollabspaces.forEach((collab) => {
            collab.couples.forEach((couple) => {
                options.push({ Collab: { name: collab.name, title: collab.title }, Organization: { name: couple.organization.name, title: couple.organization.name }, Role: { name: couple.role.name, title: couple.role.name } })
            })

        })

		try{
			current = {
				Collab: { name: defaulteOption.collabspace.name, title: defaulteOption.collabspace.title }, Organization: { name: defaulteOption.organization.name, title: defaulteOption.organization.name }, Role: { name: defaulteOption.role.name, title: defaulteOption.role.name }
			}
		}catch(error){
			console.error(error);
			current = options?.[0]
		}
        
        return { options: options, current: current }
    }

    function setPrefereceOptions() {
        getSecurityLoginUserTypes().then((result) => {
            const userCollabspaces = result.collabspaces;
            const defaulteOption = result.preferredcredentials;
            const securityLoginArrayReview = getSecurityLoginArrayReview(userCollabspaces, defaulteOption)
            securityLoginArrayReview.options

            var MyUserPreferenceStruct = {

                name: "CredentialList",
                type: "list",
                label: "Credentials",
                options: [],
                defaultValue: ""

            };
            securityLoginArrayReview.options.forEach((option) => {
                const lable = option.Collab.title + '.' + option.Organization.title + '.' + option.Role.title;
                const value = option.Collab.name + '.' + option.Organization.name + '.' + option.Role.name;
                MyUserPreferenceStruct.options.push({
                    value: value,
                    label: lable,
                    valueObj: option,
                    labelObj: option
                });
            })
            widget.addPreference(MyUserPreferenceStruct);
        })
    }
    function testEqualOptionsCompare(option1, option2) {
        if (
                option1.Collab.name === option2.Collab.name &&
                option1.Organization.name === option2.Organization.name &&
                option1.Role.name === option2.Role.name
            )
            return true;
        return false;
    }
    var mySavedValue = '';
    function makeAPreferencesOptions(invokeThisAfterChangeDetect) {
        let currentValue = widget.getValue('CredentialList');
        if (mySavedValue == '')
            mySavedValue = widget.getValue('CredentialList');

        setPrefereceOptions();
        function myOnEditEvent(params) {
            currentValue = widget.getValue('CredentialList');
            if (mySavedValue == '')
                mySavedValue = widget.getValue('CredentialList');
        }
        function myEndEditEvent(params) {
            newValue = widget.getValue('CredentialList')
            if (mySavedValue == newValue)
                console.log('equal')
            else {
                console.log('not equal')
                //loadSave.saveSession()
                mySavedValue = newValue
                invokeThisAfterChangeDetect?.(newValue)
            }
        }
        widget.addEvent('onEdit', myOnEditEvent); 
      //widget.addEvent('onRefresh', myRefreshEvent);
        widget.addEvent('endEdit', myEndEditEvent); 
    }
    return makeAPreferencesOptions
});