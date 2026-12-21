(() => {
  "use strict";
  const ENABLE_LOGIN = true; // Server writes require auth: obtain session token via /api/login
  const translations = {
    fr: { refresh:"Actualiser depuis le serveur", dailyProfit:"Bénéfice du jour", title:"Gestion & caisse hors ligne", subtitle:"Gestion & caisse hors ligne", dashboard:"Tableau de bord", pos:"Caisse", orders:"Commandes", products:"Produits", categories:"Catégories", expenses:"Dépenses", reports:"Rapports", employees:"Employés", settings:"Paramètres", themeDark:"☾ Sombre", themeLight:"☀ Lumière", quick:"＋ Nouvelle vente", welcome:"Votre activité, claire et maîtrisée.", local:"Données locales de votre établissement", admin:"Administrateur", logout:"Se déconnecter", login:"Se connecter", setup:"Créer le compte administrateur", name:"Nom", username:"Nom d'utilisateur", password:"Mot de passe", save:"Enregistrer", cancel:"Annuler", confirm:"Confirmer", search:"Rechercher", add:"Ajouter", edit:"Modifier", delete:"Supprimer", total:"Total", currency:"DA", dark:"Sombre", light:"Lumière", language:"Langue", french:"Français", arabic:"العربية", english:"English", localData:"Données centralisées", revenue:"Chiffre d’affaires", ordersCount:"Commandes", expensesTotal:"Dépenses", profit:"Bénéfice net", all:"Toutes les sections", noData:"Aucun élément à afficher", posTitle:"Produits", cart:"Panier", pay:"Encaisser la vente", emptyCart:"Le panier est vide", payment:"Mode de paiement", cash:"Espèces", card:"Carte", other:"Autre", received:"Montant reçu", change:"Monnaie", settingsTitle:"Paramètres de l’établissement", address:"Adresse", phone:"Téléphone", logo:"Logo", backup:"Exporter une sauvegarde", restore:"Importer une sauvegarde", reset:"Réinitialiser", employee:"Employé", employees:"Employés", permissions:"Sections accessibles", actions:"Actions autorisées", role:"Rôle", status:"État", available:"Disponible", unavailable:"Indisponible", category:"Catégorie", price:"Prix de vente", cost:"Prix de revient", description:"Description", date:"Date", amount:"Montant", label:"Libellé", report:"Rapport", exportCsv:"Exporter CSV", cancelOrder:"Annuler", print:"Imprimer", active:"Actif", inactive:"Inactif", noProducts:"Aucun produit", noOrders:"Aucune commande", noExpenses:"Aucune dépense", noEmployees:"Aucun employé", noCategories:"Aucune catégorie", noImage:"Aucun logo", invalid:"Valeurs invalides", required:"Champ obligatoire", saved:"Enregistré", deleted:"Supprimé", imported:"Sauvegarde importée", invalidBackup:"Sauvegarde invalide", storageError:"Impossible d’enregistrer les données.", loginGif:"Personnaliser l’animation", loading:"Vérification…", invalidCredentials:"Nom d'utilisateur ou mot de passe incorrect.", setupAdmin:"Créer le compte administrateur", firstInstall:"PREMIÈRE INSTALLATION", adminSetupText:"Ce compte principal sera le seul administrateur initial. Aucun mot de passe par défaut n’est utilisé.", passwordConfirm:"Confirmer", passwordLength:"Le mot de passe doit contenir au moins 8 caractères.", passwordsMismatch:"Les deux mots de passe ne correspondent pas.", usernameLength:"Renseignez un nom et un identifiant d’au moins 3 caractères.", identifierExists:"Cet identifiant existe déjà.", accessDenied:"Accès refusé", noAccess:"Vous n’avez pas accès à cette section.", welcomeUser:"Bienvenue", saleSaved:"Vente enregistrée", emptyCartMessage:"Le panier est vide.", unavailableProduct:"Ce produit est indisponible.", categorySaved:"Catégorie enregistrée", productAdded:"Produit ajouté", productModified:"Produit modifié", productDeleted:"Produit supprimé", expenseSaved:"Dépense enregistrée", expenseDeleted:"Dépense supprimée", employeeSaved:"Employé enregistré", employeeDeleted:"Employé supprimé", settingsSaved:"Paramètres enregistrés", logoSaved:"Logo et favicon circulaire enregistrés", cartCleared:"Panier vidé", saleCompleted:"Vente enregistrée", orderCanceled:"Commande annulée", dataReset:"Données réinitialisées", backupExported:"Sauvegarde exportée", invalidImage:"Image invalide : PNG, JPG ou WebP de 5 Mo maximum.", invalidGif:"Choisissez un GIF, PNG ou JPG de 8 Mo maximum.", invalidLogo:"Logo invalide : PNG, JPG ou WebP de 5 Mo maximum.", faviconError:"Le favicon circulaire n’a pas pu être généré.", storageUnavailable:"Stockage local indisponible", browserBlocks:"La fenêtre d’impression est bloquée par ce navigateur. Autorisez les fenêtres contextuelles.", adminProtected:"Le dernier administrateur actif ne peut pas être supprimé.", lastAdmin:"Le dernier administrateur actif ne peut pas être désactivé ou rétrogradé.", cannotDeleteAdmin:"Vous n’avez pas le droit de supprimer les employés.", cannotEditAdmin:"Vous n’avez pas le droit de modifier les employés.", cannotAddAdmin:"Vous n’avez pas le droit d’ajouter des employés.", confirmDeleteProduct:"Supprimer ce produit ?", productHistorical:"Le produit sera retiré du catalogue, mais les commandes historiques resteront intactes.", confirmDeleteCategory:"Supprimer cette catégorie ?", categoryUsed:"Les produits liés seront déplacés vers « Sans catégorie ». Continuer ?", confirmDeleteExpense:"Supprimer cette dépense ?", expenseRemoved:"Elle ne sera plus comptée dans le bénéfice.", confirmDeleteEmployee:"Supprimer cet employé ?", employeeRemoved:"Son compte local sera supprimé.", confirmCancelOrder:"Annuler cette commande ?", confirmReset:"Réinitialiser toutes les données ?", resetWarning:"Cette action est irréversible. Exportez une sauvegarde avant de continuer.", confirmImport:"Importer cette sauvegarde ?", replaceCurrent:"Les données actuelles seront remplacées. Exportez-les d’abord si nécessaire.", invalidBackupFile:"Fichier de sauvegarde invalide.", noAccessPos:"Vous n’avez pas accès à la caisse.", rememberUsername:"Se souvenir de mon identifiant", offlineNote:"Données centralisées sur le serveur", passwordProtected:"Mot de passe protégé par PBKDF2-SHA-256.", localBrowser:"Mode hors ligne", permissionsNote:"Les restrictions hors ligne sont visuelles uniquement; elles ne remplacent pas une authentification serveur.", accountActive:"Actif", accountInactive:"Inactif", allSections:"Toutes les sections", sectionsAccess:"Sections accessibles", actionsAllowed:"Actions autorisées", view:"Voir", add:"Ajouter", edit:"Modifier", deleteAction:"Supprimer", completeSales:"Finaliser les ventes", cancelOrders:"Annuler les commandes", financial:"Voir les finances", cashier:"Caissier", manager:"Gérant", employeeRole:"Employé", administrator:"Administrateur", dateField:"Date", itemField:"Articles", stateField:"État", cashField:"Espèces", cardField:"Carte", otherField:"Autre", receivedField:"Montant reçu", paymentField:"Paiement", printField:"Ticket", cancelField:"Annuler", clearCart:"Vider le panier", quantityField:"Quantité", sellingPrice:"Prix de vente", costPrice:"Prix de revient", availability:"Disponibilité", productField:"Produit", phoneField:"Téléphone", addressField:"Adresse", nameField:"Nom", roleField:"Rôle", identifierField:"Identifiant", passwordField:"Mot de passe", newEmployee:"Nouvel employé", editEmployee:"Modifier l’employé", newProduct:"Nouveau produit", editProduct:"Modifier le produit", newCategory:"Nouvelle catégorie", editCategory:"Modifier la catégorie", newExpense:"Nouvelle dépense", editExpense:"Modifier la dépense", salesReport:"Rapport des ventes", bestSales:"Meilleures ventes", sevenDays:"Bénéfice des 7 derniers jours", dailyRevenue:"Votre activité, claire et maîtrisée.", localDataText:"Données locales de votre établissement", premium:"Gestion & caisse hors ligne", reportsText:"Les rapports apparaîtront après vos premières ventes.", noSales:"Aucune vente pour le moment.", openPos:"Ouvrez la caisse pour commencer.", noCategory:"Sans catégorie", noDescription:"Sans description", availableStatus:"Disponible", unavailableStatus:"Indisponible", toOrder:"À commander", recentOrders:"Dernières commandes", categoryProducts:"Produits", categoryImage:"Image", productImage:"Photo", noLogo:"Aucun logo", imagePreview:"Aperçu de l’image", removeImage:"Retirer la photo existante", gifUpload:"Personnaliser l’animation", logoUpload:"Logo", backupImport:"Importer une sauvegarde", backupExport:"Exporter une sauvegarde", dataLocal:"Données locales", persistNote:"Les modifications sont enregistrées sur le serveur central.", browserNote:"Les données sont synchronisées avec le serveur central.", premiumNote:"Sauvegardes automatiques et données sécurisées localement.", securityNote:"Mode hors ligne · Données conservées localement", offlineAuth:"Les restrictions hors ligne sont visuelles uniquement; elles ne remplacent pas une authentification serveur.", noInternet:"Aucun service internet n’est requis.", currencyText:"DA", moneyFormat:"DZD", printTicket:"Imprimer le ticket", saleDoneHint:"Votre vente est enregistrée. Imprimez le ticket maintenant.", unitProfit:"Profit unitaire", productProfit:"Bénéfice produits", profitToday:"Aujourd’hui", profitWeek:"7 jours", profitMonth:"30 jours", profitPeriods:"Bénéfice produits par période", bestProfitProducts:"Produits les plus rentables", dayCost:"Coût du jour", dayNetProfit:"Bénéfice net du jour", employeePayments:"Paiements employés", workDate:"Date de travail", paymentDate:"Date de paiement", workHours:"Heures de travail", workMinutes:"Minutes", amountPaid:"Montant payé", paymentHistory:"Historique des paiements", addPayment:"Ajouter un paiement", editPayment:"Modifier le paiement", deletePayment:"Supprimer le paiement", paymentSaved:"Paiement enregistré", paymentDeleted:"Paiement supprimé", employeeName:"Nom de l'employé", note:"Note", superAdmin:"Super Admin", superAdminPanel:"Administration avancée", customization:"Personnalisation", backgroundImage:"Image de fond", changeBackground:"Changer le fond", resetBackground:"Réinitialiser le fond", faviconLabel:"Favicon", appLogo:"Logo de l'application", fontLabel:"Police", buttonNames:"Noms des boutons", saveCustomization:"Enregistrer la personnalisation", resetDefaults:"Réinitialiser par défaut", colorPicker:"Sélecteur de couleurs", primaryColor:"Couleur principale", bgColor:"Fond", panelColor:"Panneaux", textColor:"Texte", navColor:"Menu", applyColors:"Appliquer les couleurs", resetColors:"Réinitialiser les couleurs", preview:"Aperçu", permissionsControl:"Permissions des boutons et actions", noPayments:"Aucun paiement", superAdminOnly:"Réservé au Super Admin" },
    ar: { refresh:"تحديث من الخادم", dailyProfit:"ربح اليوم", title:"إدارة ومبيعات غير متصلة", subtitle:"إدارة ومبيعات غير متصلة", dashboard:"لوحة التحكم", pos:"الصندوق", orders:"الطلبات", products:"المنتجات", categories:"الفئات", expenses:"المصاريف", reports:"التقارير", employees:"الموظفون", settings:"الإعدادات", themeDark:"☾ داكن", themeLight:"☀ فاتح", quick:"＋ بيع جديد", welcome:"نشاطك، مسيّر بوضوح.", local:"بيانات محلية لمؤسستك", admin:"مسؤول", logout:"تسجيل الخروج", login:"تسجيل الدخول", setup:"إنشاء حساب المسؤول", name:"الاسم", username:"اسم المستخدم", password:"كلمة المرور", save:"حفظ", cancel:"إلغاء", confirm:"تأكيد", search:"بحث", add:"إضافة", edit:"تعديل", delete:"حذف", total:"المجموع", currency:"د.ج", dark:"داكن", light:"فاتح", language:"اللغة", french:"Français", arabic:"العربية", english:"English", localData:"بيانات مركزية", revenue:"الإيرادات", ordersCount:"الطلبات", expensesTotal:"المصاريف", profit:"صافي الربح", all:"كل الأقسام", noData:"لا توجد عناصر", posTitle:"المنتجات", cart:"السلة", pay:"إتمام البيع", emptyCart:"السلة فارغة", payment:"طريقة الدفع", cash:"نقداً", card:"بطاقة", other:"أخرى", received:"المبلغ المستلم", change:"الباقي", settingsTitle:"إعدادات المؤسسة", address:"العنوان", phone:"الهاتف", logo:"الشعار", backup:"تصدير نسخة احتياطية", restore:"استيراد نسخة احتياطية", reset:"إعادة تعيين", employee:"موظف", employees:"الموظفون", permissions:"الأقسام المتاحة", actions:"الإجراءات المسموحة", role:"الدور", status:"الحالة", available:"متاح", unavailable:"غير متاح", category:"الفئة", price:"سعر البيع", cost:"سعر التكلفة", description:"الوصف", date:"التاريخ", amount:"المبلغ", label:"العنوان", report:"تقرير", exportCsv:"تصدير CSV", cancelOrder:"إلغاء", print:"طباعة", active:"نشط", inactive:"غير نشط", noProducts:"لا توجد منتجات", noOrders:"لا توجد طلبات", noExpenses:"لا توجد مصاريف", noEmployees:"لا يوجد موظفون", noCategories:"لا توجد فئات", noImage:"لا يوجد شعار", invalid:"قيم غير صالحة", required:"حقل إجباري", saved:"تم الحفظ", deleted:"تم الحذف", imported:"تم استيراد النسخة", invalidBackup:"نسخة احتياطية غير صالحة", storageError:"تعذر حفظ البيانات.", loginGif:"تخصيص الرسوم", loading:"التحقق…", invalidCredentials:"اسم المستخدم أو كلمة المرور غير صحيحة.", setupAdmin:"إنشاء حساب المسؤول", firstInstall:"التثبيت الأول", adminSetupText:"هذا الحساب سيكون المسؤول principal. لا توجد كلمة مرور افتراضية.", passwordConfirm:"تأكيد", passwordLength:"كلمة المرور يجب أن تحتوي على 8 أحرف على الأقل.", passwordsMismatch:"كلمتا المرور غير متطابقتين.", usernameLength:"أدخل اسمًا واسم مستخدم من 3 أحرف على الأقل.", identifierExists:"اسم المستخدم موجود مسبقًا.", accessDenied:"تم رفض الوصول", noAccess:"لا يمكنك الوصول إلى هذا القسم.", welcomeUser:"مرحبا", saleSaved:"تم تسجيل البيع", emptyCartMessage:"السلة فارغة.", unavailableProduct:"هذا المنتج غير متاح.", categorySaved:"تم حفظ الفئة", productAdded:"تمت إضافة المنتج", productModified:"تم تعديل المنتج", productDeleted:"تم حذف المنتج", expenseSaved:"تم حفظ المصاريف", expenseDeleted:"تم حذف المصاريف", employeeSaved:"تم حفظ الموظف", employeeDeleted:"تم حذف الموظف", settingsSaved:"تم حفظ الإعدادات", logoSaved:"تم حفظ الشعار وfavicon الدائري", cartCleared:"تم تفريغ السلة", saleCompleted:"تم تسجيل البيع", orderCanceled:"تم إلغاء الطلب", dataReset:"تمت إعادة تعيين البيانات", backupExported:"تم تصدير النسخة", invalidImage:"صورة غير صالحة: PNG أو JPG أو WebP بحد أقصى 5 ميغابايت.", invalidGif:"اختر GIF أو PNG أو JPG بحد أقصى 8 ميغابايت.", invalidLogo:"شعار غير صالح: PNG أو JPG أو WebP بحد أقصى 5 ميغابايت.", faviconError:"تعذر إنشاء favicon الدائري.", storageUnavailable:"التخزين المحلي غير متاح", browserBlocks:"نافذة الطباعة محجوبة من المتصفح. اسمح بالنوافذ المنبثقة.", adminProtected:"لا يمكن حذف آخر مسؤول نشط.", lastAdmin:"لا يمكن تعطيل أو تغيير آخر مسؤول نشط.", cannotDeleteAdmin:"ليس لديك صلاحية حذف الموظفين.", cannotEditAdmin:"ليس لديك صلاحية تعديل الموظفين.", cannotAddAdmin:"ليس لديك صلاحية إضافة الموظفين.", confirmDeleteProduct:"حذف هذا المنتج؟", productHistorical:"سيتم إزالة المنتج من الكتالوج، لكن الطلبات التاريخية ستبقى.", confirmDeleteCategory:"حذف هذه الفئة؟", categoryUsed:"سيتم نقل المنتجات المرتبطة إلى « بدون فئة ». متابعة؟", confirmDeleteExpense:"حذف هذا المصاريف؟", expenseRemoved:"لن يُحتسب في الربح.", confirmDeleteEmployee:"حذف هذا الموظف؟", employeeRemoved:"سيتم حذف حسابه المحلي.", confirmCancelOrder:"إلغاء هذا الطلب؟", confirmReset:"إعادة تعيين جميع البيانات؟", resetWarning:"هذا الإجراء لا رجعة فيه. صدّر نسخة احتياطية أولاً.", confirmImport:"استيراد هذه النسخة؟", replaceCurrent:"سيتم استبدال البيانات الحالية. صدّرها أولاً إذا لزم.", invalidBackupFile:"ملف النسخة غير صالح.", noAccessPos:"لا يمكنك الوصول إلى الصندوق.", rememberUsername:"تذكر اسم المستخدم", offlineNote:"البيانات مركزية على الخادم", passwordProtected:"كلمة المرور محمية بـ PBKDF2-SHA-256.", localBrowser:"وضع غير متصل", permissionsNote:"القيود غير المتصلة بصرية فقط ولا تحل محل مصادقة الخادم.", accountActive:"نشط", accountInactive:"غير نشط", allSections:"جميع الأقسام", sectionsAccess:"الأقسام المتاحة", actionsAllowed:"الإجراءات المسموحة", view:"عرض", add:"إضافة", edit:"تعديل", deleteAction:"حذف", completeSales:"إتمام المبيعات", cancelOrders:"إلغاء الطلبات", financial:"عرض المالية", cashier:"صراف", manager:"مدير", employeeRole:"موظف", administrator:"مسؤول", dateField:"التاريخ", itemField:"العناصر", stateField:"الحالة", cashField:"نقداً", cardField:"بطاقة", otherField:"أخرى", receivedField:"المبلغ المستلم", paymentField:"الدفع", printField:"تذكرة", cancelField:"إلغاء", clearCart:"تفريغ السلة", quantityField:"الكمية", sellingPrice:"سعر البيع", costPrice:"سعر التكلفة", availability:"التوفر", productField:"المنتج", phoneField:"الهاتف", addressField:"العنوان", nameField:"الاسم", roleField:"الدور", identifierField:"المعرف", passwordField:"كلمة المرور", newEmployee:"موظف جديد", editEmployee:"تعديل الموظف", newProduct:"منتج جديد", editProduct:"تعديل المنتج", newCategory:"فئة جديدة", editCategory:"تعديل الفئة", newExpense:"مصاريف جديدة", editExpense:"تعديل المصاريف", salesReport:"تقرير المبيعات", bestSales:"أفضل المبيعات", sevenDays:"ربح 7 أيام", dailyRevenue:"نشاطك، مسيّر بوضوح.", localDataText:"بيانات محلية لمؤسستك", premium:"إدارة ومبيعات غير متصلة", reportsText:"ستظهر التقارير بعد أول مبيعات.", noSales:"لا توجد مبيعات حتى الآن.", openPos:"افتح الصندوق للبدء.", noCategory:"بدون فئة", noDescription:"بدون وصف", availableStatus:"متاح", unavailableStatus:"غير متاح", toOrder:"يجب طلبه", recentOrders:"آخر الطلبات", categoryProducts:"المنتجات", categoryImage:"صورة", productImage:"صورة", noLogo:"لا يوجد شعار", imagePreview:"معاينة الصورة", removeImage:"إزالة الصورة", gifUpload:"تخصيص الرسوم", logoUpload:"الشعار", backupImport:"استيراد نسخة", backupExport:"تصدير نسخة", dataLocal:"بيانات محلية", persistNote:"تُحفظ التعديلات على الخادم المركزي.", browserNote:"تتم مزامنة البيانات مع الخادم المركزي.", premiumNote:"نسخ احتياطية تلقائية وبيانات محلية آمنة.", securityNote:"وضع غير متصل · البيانات محفوظة محليًا", offlineAuth:"القيود غير المتصلة بصرية فقط ولا تحل محل مصادقة الخادم.", noInternet:"لا حاجة لخدمة إنترنت.", currencyText:"د.ج", moneyFormat:"DZD", printTicket:"طباعة الفاتورة", saleDoneHint:"تم تسجيل البيع. اطبع الفاتورة الآن.", unitProfit:"ربح الوحدة", productProfit:"ربح المنتجات", profitToday:"اليوم", profitWeek:"7 أيام", profitMonth:"30 يوماً", profitPeriods:"ربح المنتجات حسب الفترة", bestProfitProducts:"المنتجات الأكثر ربحاً", dayCost:"تكلفة اليوم", dayNetProfit:"صافي ربح اليوم", employeePayments:"مدفوعات الموظفين", workDate:"تاريخ العمل", paymentDate:"تاريخ الدفع", workHours:"ساعات العمل", workMinutes:"الدقائق", amountPaid:"المبلغ المدفوع", paymentHistory:"سجل المدفوعات", addPayment:"إضافة دفعة", editPayment:"تعديل الدفعة", deletePayment:"حذف الدفعة", paymentSaved:"تم حفظ الدفعة", paymentDeleted:"تم حذف الدفعة", employeeName:"اسم الموظف", note:"ملاحظة", superAdmin:"المشرف الأعلى", superAdminPanel:"الإدارة المتقدمة", customization:"التخصيص", backgroundImage:"صورة الخلفية", changeBackground:"تغيير الخلفية", resetBackground:"إعادة تعيين الخلفية", faviconLabel:"أيقونة الموقع", appLogo:"شعار التطبيق", fontLabel:"الخط", buttonNames:"أسماء الأزرار", saveCustomization:"حفظ التخصيص", resetDefaults:"إعادة الإعدادات الافتراضية", colorPicker:"منتقي الألوان", primaryColor:"اللون الرئيسي", bgColor:"الخلفية", panelColor:"الألواح", textColor:"النص", navColor:"القائمة", applyColors:"تطبيق الألوان", resetColors:"إعادة تعيين الألوان", preview:"معاينة", permissionsControl:"صلاحيات الأزرار والإجراءات", noPayments:"لا توجد مدفوعات", superAdminOnly:"خاص بالمشرف الأعلى" },
    en: { refresh:"Refresh from server", dailyProfit:"Daily profit", title:"Offline management & sales", subtitle:"Offline management & sales", dashboard:"Dashboard", pos:"POS", orders:"Orders", products:"Products", categories:"Categories", expenses:"Expenses", reports:"Reports", employees:"Employees", settings:"Settings", themeDark:"☾ Dark", themeLight:"☀ Light", quick:"＋ New sale", welcome:"Your activity, clearly managed.", local:"Local data for your establishment", admin:"Administrator", logout:"Sign out", login:"Sign in", setup:"Create administrator account", name:"Name", username:"Username", password:"Password", save:"Save", cancel:"Cancel", confirm:"Confirm", search:"Search", add:"Add", edit:"Edit", delete:"Delete", total:"Total", currency:"DA", dark:"Dark", light:"Light", language:"Language", french:"Français", arabic:"العربية", english:"English", localData:"Central data", revenue:"Revenue", ordersCount:"Orders", expensesTotal:"Expenses", profit:"Net profit", all:"All sections", noData:"No items to display", posTitle:"Products", cart:"Cart", pay:"Complete sale", emptyCart:"The cart is empty.", payment:"Payment method", cash:"Cash", card:"Card", other:"Other", received:"Amount received", change:"Change", settingsTitle:"Establishment settings", address:"Address", phone:"Phone", logo:"Logo", backup:"Export backup", restore:"Import backup", reset:"Reset", employee:"Employee", employees:"Employees", permissions:"Accessible sections", actions:"Allowed actions", role:"Role", status:"Status", available:"Available", unavailable:"Unavailable", category:"Category", price:"Selling price", cost:"Cost price", description:"Description", date:"Date", amount:"Amount", label:"Label", report:"Report", exportCsv:"Export CSV", cancelOrder:"Cancel", print:"Print", active:"Active", inactive:"Inactive", noProducts:"No products", noOrders:"No orders", noExpenses:"No expenses", noEmployees:"No employees", noCategories:"No categories", noImage:"No logo", invalid:"Invalid values", required:"Required field", saved:"Saved", deleted:"Deleted", imported:"Backup imported", invalidBackup:"Invalid backup", storageError:"Unable to save data.", loginGif:"Customize animation", loading:"Checking…", invalidCredentials:"Incorrect username or password.", setupAdmin:"Create administrator account", firstInstall:"FIRST INSTALLATION", adminSetupText:"This account will be the primary administrator. No default password is used.", passwordConfirm:"Confirm", passwordLength:"Password must contain at least 8 characters.", passwordsMismatch:"Passwords do not match.", usernameLength:"Enter a name and username of at least 3 characters.", identifierExists:"This username already exists.", accessDenied:"Access denied", noAccess:"You do not have access to this section.", welcomeUser:"Welcome", saleSaved:"Sale saved", emptyCartMessage:"The cart is empty.", unavailableProduct:"This product is unavailable.", categorySaved:"Category saved", productAdded:"Product added", productModified:"Product modified", productDeleted:"Product deleted", expenseSaved:"Expense saved", expenseDeleted:"Expense deleted", employeeSaved:"Employee saved", employeeDeleted:"Employee deleted", settingsSaved:"Settings saved", logoSaved:"Logo and circular favicon saved", cartCleared:"Cart cleared", saleCompleted:"Sale saved", orderCanceled:"Order canceled", dataReset:"Data reset", backupExported:"Backup exported", invalidImage:"Invalid image: PNG, JPG or WebP, 5 MB maximum.", invalidGif:"Choose a GIF, PNG or JPG, 8 MB maximum.", invalidLogo:"Invalid logo: PNG, JPG or WebP, 5 MB maximum.", faviconError:"Circular favicon could not be generated.", storageUnavailable:"Local storage unavailable", browserBlocks:"The print window is blocked by this browser. Allow pop-up windows.", adminProtected:"The last active administrator cannot be deleted.", lastAdmin:"The last active administrator cannot be disabled or demoted.", cannotDeleteAdmin:"You do not have permission to delete employees.", cannotEditAdmin:"You do not have permission to edit employees.", cannotAddAdmin:"You do not have permission to add employees.", confirmDeleteProduct:"Delete this product?", productHistorical:"The product will be removed from the catalog, but historical orders will remain.", confirmDeleteCategory:"Delete this category?", categoryUsed:"Linked products will move to “No category”. Continue?", confirmDeleteExpense:"Delete this expense?", expenseRemoved:"It will no longer be counted in profit.", confirmDeleteEmployee:"Delete this employee?", employeeRemoved:"Their local account will be deleted.", confirmCancelOrder:"Cancel this order?", confirmReset:"Reset all data?", resetWarning:"This action is irreversible. Export a backup first.", confirmImport:"Import this backup?", replaceCurrent:"Current data will be replaced. Export it first if needed.", invalidBackupFile:"Invalid backup file.", noAccessPos:"You do not have access to the POS.", rememberUsername:"Remember my username", offlineNote:"Centralized data on the server", passwordProtected:"Password protected by PBKDF2-SHA-256.", localBrowser:"Offline mode", permissionsNote:"Offline restrictions are visual only and do not replace server authentication.", accountActive:"Active", accountInactive:"Inactive", allSections:"All sections", sectionsAccess:"Accessible sections", actionsAllowed:"Allowed actions", view:"View", add:"Add", edit:"Edit", deleteAction:"Delete", completeSales:"Complete sales", cancelOrders:"Cancel orders", financial:"View finance", cashier:"Cashier", manager:"Manager", employeeRole:"Employee", administrator:"Administrator", dateField:"Date", itemField:"Items", stateField:"Status", cashField:"Cash", cardField:"Card", otherField:"Other", receivedField:"Amount received", paymentField:"Payment", printField:"Receipt", cancelField:"Cancel", clearCart:"Clear cart", quantityField:"Quantity", sellingPrice:"Selling price", costPrice:"Cost price", availability:"Availability", productField:"Product", phoneField:"Phone", addressField:"Address", nameField:"Name", roleField:"Role", identifierField:"Username", passwordField:"Password", newEmployee:"New employee", editEmployee:"Edit employee", newProduct:"New product", editProduct:"Edit product", newCategory:"New category", editCategory:"Edit category", newExpense:"New expense", editExpense:"Edit expense", salesReport:"Sales report", bestSales:"Best sales", sevenDays:"7-day profit", dailyRevenue:"Your activity, clearly managed.", localDataText:"Local data for your establishment", premium:"Offline management & sales", reportsText:"Reports will appear after your first sales.", noSales:"No sales yet.", openPos:"Open the POS to start.", noCategory:"No category", noDescription:"No description", availableStatus:"Available", unavailableStatus:"Unavailable", toOrder:"Reorder", recentOrders:"Recent orders", categoryProducts:"Products", categoryImage:"Image", productImage:"Image", noLogo:"No logo", imagePreview:"Image preview", removeImage:"Remove image", gifUpload:"Customize animation", logoUpload:"Logo", backupImport:"Import backup", backupExport:"Export backup", dataLocal:"Local data", persistNote:"Changes are saved to the central server.", browserNote:"Data is synchronized with the central server.", premiumNote:"Automatic backups and locally secure data.", securityNote:"Offline mode · Data stored locally", offlineAuth:"Offline restrictions are visual only and do not replace server authentication.", noInternet:"No internet service required.", currencyText:"DA", moneyFormat:"DZD", unitProfit:"Unit profit", productProfit:"Product profit", profitToday:"Today", profitWeek:"7 days", profitMonth:"30 days", profitPeriods:"Product profit by period", bestProfitProducts:"Most profitable products", dayCost:"Day cost", dayNetProfit:"Day net profit", employeePayments:"Employee payments", workDate:"Work date", paymentDate:"Payment date", workHours:"Work hours", workMinutes:"Minutes", amountPaid:"Amount paid", paymentHistory:"Payment history", addPayment:"Add payment", editPayment:"Edit payment", deletePayment:"Delete payment", paymentSaved:"Payment saved", paymentDeleted:"Payment deleted", employeeName:"Employee name", note:"Note", superAdmin:"Super Admin", superAdminPanel:"Advanced administration", customization:"Customization", backgroundImage:"Background image", changeBackground:"Change background", resetBackground:"Reset background", faviconLabel:"Favicon", appLogo:"App logo", fontLabel:"Font", buttonNames:"Button names", saveCustomization:"Save customization", resetDefaults:"Reset defaults", colorPicker:"Color picker", primaryColor:"Primary color", bgColor:"Background", panelColor:"Panels", textColor:"Text", navColor:"Menu", applyColors:"Apply colors", resetColors:"Reset colors", preview:"Preview", permissionsControl:"Button and action permissions", noPayments:"No payments", superAdminOnly:"Super Admin only" },
  };
  Object.assign(translations.fr, { deliveryMethod:"Mode de livraison", pickupStore:"Retrait en magasin", outsideDelivery:"Livraison à l’extérieur", cashOnly:"Espèces uniquement", orderDetails:"Détails de la commande", details:"Détails", customer:"Client", orderType:"Type", deliveryFee:"Frais de livraison", deliveryFeeNote:"Montant appliqué automatiquement aux livraisons à l’extérieur.", defaultFeeNote:"Valeur par défaut : 150 DA", resetDefaultFee:"Rétablir 150 DA", deliveryFeeSaved:"Frais de livraison enregistrés", subtotal:"Sous-total" });
  Object.assign(translations.fr, { customerPhoneNumber:"Numéro de téléphone", invalidPhone:"Numéro de téléphone invalide" });
  Object.assign(translations.ar, { customerPhoneNumber:"رقم الهاتف", invalidPhone:"رقم الهاتف غير صالح" });
  Object.assign(translations.en, { customerPhoneNumber:"Phone number", invalidPhone:"Invalid phone number" });
  Object.assign(translations.ar, { deliveryMethod:"طريقة التسليم", pickupStore:"تسليم في المتجر", outsideDelivery:"تسليم خارجاً", cashOnly:"نقداً فقط", orderDetails:"تفاصيل الطلب", details:"التفاصيل", customer:"العميل", orderType:"النوع", deliveryFee:"سعر التوصيل", deliveryFeeNote:"المبلغ المطبق تلقائياً على التوصيل خارجاً.", defaultFeeNote:"القيمة الافتراضية: 150 د.ج", resetDefaultFee:"إعادة ضبط 150 د.ج", deliveryFeeSaved:"تم حفظ سعر التوصيل", subtotal:"المجموع الفرعي" });
  Object.assign(translations.en, { deliveryMethod:"Delivery Method", pickupStore:"Pickup at Store", outsideDelivery:"Outside Delivery", cashOnly:"Cash only", orderDetails:"Order details", details:"Details", customer:"Customer", orderType:"Type", deliveryFee:"Delivery Fee", deliveryFeeNote:"Amount applied automatically to outside deliveries.", defaultFeeNote:"Default: 150 DZD", resetDefaultFee:"Reset to 150 DZD", deliveryFeeSaved:"Delivery fee saved", subtotal:"Subtotal" });
  delete translations.fr.card; delete translations.fr.other;
  delete translations.ar.card; delete translations.ar.other;
  delete translations.en.card; delete translations.en.other;
  const STORE_LOGO_URL = new URL("assets/store-logo.jpg", document.baseURI).href;
  let language = "fr";
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  if (["fr", "ar", "en"].includes(requestedLanguage)) language = requestedLanguage;
  if (!["fr","ar","en"].includes(language)) language = "fr";
  const t = key => (translations[language] && translations[language][key]) || translations.fr[key] || key;
  const isRTL = () => language === "ar";
  const money = n => new Intl.NumberFormat(language === "ar" ? "ar-DZ" : "fr-DZ", { style: "currency", currency: "DZD", maximumFractionDigits: 0 }).format(Number(n) || 0);
  const DEFAULT_DELIVERY_FEE = 150;
  const configuredDeliveryFee = () => { const n = Number(state?.settings?.deliveryFee); return Number.isFinite(n) && n >= 0 ? n : DEFAULT_DELIVERY_FEE; };
  const deliveryFeeFor = method => method === t("outsideDelivery") ? configuredDeliveryFee() : 0;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
  const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  const today = () => new Date().toISOString().slice(0, 10);
  const initial = () => ({ version: 4, theme: "dark", products: [], categories: [{ id: uid(), name: "Pizzas", image: "" }, { id: uid(), name: "Boissons", image: "" }], orders: [], expenses: [], employees: [], employeePayments: [], settings: { name: "DZ Legends Pizza", address: "", phone: "", logo: "", loginGif: "", favicon32: "", favicon64: "", theme: "dark", deliveryFee: DEFAULT_DELIVERY_FEE, customization: defaultCustomization() } });
  const pages = ["dashboard", "pos", "orders", "products", "categories", "expenses", "reports", "deliveryFee", "employees", "settings"];
  const ADMIN_ROLE = "Administrator";
  const SUPER_ADMIN_ROLE = "Super Admin";
  function defaultCustomization() {
    return {
      backgroundImage: "", logo: "", favicon: "", fontFamily: "",
      labels: {},
      colors: { primary: "#d6a928", bg: "#f5f6f7", panel: "#ffffff", text: "#202426", muted: "#727a7d", line: "#e4e7e8", nav: "#171c1d" },
      buttonPermissions: {}
    };
  }
  function labels() { return Object.fromEntries(pages.map(p => [p, t(p)])); }
  function setLanguage(next) { if (!["fr","ar","en"].includes(next)) return; language = next; try { const url = new URL(window.location.href); url.searchParams.set("lang", next); history.replaceState(null, "", url.pathname + url.search + url.hash); } catch {} layout(); }
  function languageSwitcher() { return `<div class="language-switcher"><button type="button" class="${language==="fr"?"active":""}" data-lang="fr">${t("french")}</button><button type="button" class="${language==="ar"?"active":""}" data-lang="ar">${t("arabic")}</button><button type="button" class="${language==="en"?"active":""}" data-lang="en">${t("english")}</button></div>`; }
  function b64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))); }
  function fromB64(value) { return Uint8Array.from(atob(value), c => c.charCodeAt(0)); }
  function circularFavicon(source, size) { return new Promise((resolve, reject) => { const image = new Image(); image.onload = () => { const canvas = document.createElement("canvas"); canvas.width = size; canvas.height = size; const ctx = canvas.getContext("2d"); ctx.clearRect(0, 0, size, size); ctx.save(); ctx.beginPath(); ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2); ctx.clip(); const scale = Math.max(size / image.width, size / image.height), width = image.width * scale, height = image.height * scale; ctx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height); ctx.restore(); resolve(canvas.toDataURL("image/png")); }; image.onerror = reject; image.src = source; }); }
  async function faviconSet(source) { return { favicon32: await circularFavicon(source, 32), favicon64: await circularFavicon(source, 64) }; }
  async function ensureCircularFavicon() { if (!state.settings.logo) return false; if (state.settings.favicon32 && state.settings.favicon64) return false; try { Object.assign(state.settings, await faviconSet(state.settings.logo)); markDirty("settings"); await save(); return true; } catch { return false; } }
  const API_BASE = window.location.origin && window.location.protocol.startsWith("http") ? window.location.origin : "";
  async function load() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(API_BASE + "/api/state", { cache: "no-store", signal: controller.signal });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) throw new Error(payload.error || "Le serveur central est inaccessible (" + response.status + ")");
      if (!payload.state) throw new Error("Réponse du serveur invalide");
      lastSyncStale = Boolean(payload.stale);
      lastSyncWarning = payload.warning || "";
      lastStateOk = true;
      return migrate(payload.state);
    } catch (error) {
      lastStateOk = false;
      if (error.name === "AbortError") throw new Error("Le serveur met trop de temps à répondre. Réessayez.");
      throw error;
    } finally { clearTimeout(timer); }
  }
  async function updateSyncStatus() {
    const labels = [document.getElementById("sync-label"), document.getElementById("sync-label-mobile")].filter(Boolean);
    if (!labels.length) return;
    const setSync = (text, color, title = "") => labels.forEach(label => { label.textContent = text; label.style.color = color; if (title) label.title = title; });
    try {
      const res = await fetch(API_BASE + "/api/health", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (lastSyncStale) return setSync("Données en cache", "#d6a928", lastSyncWarning || "Serveur momentanément indisponible");
      if (!lastStateOk) return setSync("Données non chargées", "#cf5353");
      if (data.ok && data.github === "connected") return setSync("GitHub connecté", "#5ec895");
      if (data.ok) return setSync("Serveur prêt", "#d6a928");
      setSync("Hors ligne", "#cf5353");
    } catch { setSync("Hors ligne", "#cf5353"); }
  }
  async function save() {
    const sections = {};
    for (const key of dirtySections) if (state[key] !== undefined) sections[key] = state[key];
    if (!Object.keys(sections).length) return { ok: true, skipped: true };
    state.version = (state.version || 0) + 1;
    const response = await fetch(API_BASE + "/api/state", { method: "PUT", headers: authHeaders(), body: JSON.stringify({ sections, version: state.version }) });
    const payload = await response.json().catch(() => ({}));
    if (response.status === 401) {
      throw new Error(payload.error || "Requête non autorisée (401).");
    }
    if (response.status === 403) throw new Error(payload.error || "Action non autorisée.");
    if (!response.ok || !payload.ok) throw new Error(payload.error || "Échec de l'enregistrement (" + response.status + ")");
    dirtySections.clear();
    lastSyncStale = false;
    return payload;
  }
  function safeSave(action, ...sections) {
    for (const key of sections.flat()) if (key) markDirty(key);
    const run = () => (action ? Promise.resolve(action()) : Promise.resolve({ ok: true, skipped: true }));
    if (!sections.flat().some(k => dirtySections.has(k))) return run().catch(() => {});
    return save().then(run).catch(e => { fail(e && e.message ? e.message : "Échec de l'enregistrement."); throw e; });
  }
  function migrate(s) {
    const fresh = initial();
    const out = { ...fresh, ...s, settings: { ...fresh.settings, ...(s.settings || {}) } };
    out.products = (s.products || []).map(({ stock, minStock, ...p }) => ({ cost: 0, available: true, description: "", doughBalls: 0, ...p, doughBalls: Math.max(0, Number(p.doughBalls || 0)), cost: Number(p.cost || 0), price: Number(p.price || 0) }));
    out.doughStock = Math.max(0, Number(s.doughStock || 0));
    out.doughStockMovements = Array.isArray(s.doughStockMovements) ? s.doughStockMovements : [];
    out.settings.doughLowStockThreshold = Math.max(0, Number(s.settings?.doughLowStockThreshold ?? 10));
    out.settings.reportResetAt = s.settings?.reportResetAt || "";
    out.categories = (s.categories || fresh.categories).map(c => ({ image: "", ...c }));
    out.orders = (s.orders || []).map(({ stockApplied, ...o }) => ({ status: "Terminée", payment: t("cash"), ...o, items: Array.isArray(o.items) ? o.items.map(i => ({ ...i, cost: Number(i.cost || 0), price: Number(i.price || 0), qty: Number(i.qty || 0), profit: Number.isFinite(Number(i.profit)) ? Number(i.profit) : (Number(i.price || 0) - Number(i.cost || 0)) })) : [] }));
    out.expenses = s.expenses || [];
    out.employeePayments = Array.isArray(s.employeePayments) ? s.employeePayments.map(x => ({ id: x.id || uid(), employeeId: x.employeeId || "", employeeName: String(x.employeeName || ""), workDate: String(x.workDate || x.date || today()).slice(0, 10), paymentDate: String(x.paymentDate || x.date || today()).slice(0, 10), workHours: Number(x.workHours || 0), workMinutes: Number(x.workMinutes || 0), amount: Number(x.amount || 0), note: String(x.note || "") })) : [];
    if (Array.isArray(s.stock)) out.stock = s.stock; else delete out.stock;
    if (Array.isArray(s.stockMovements)) out.stockMovements = s.stockMovements; else delete out.stockMovements;
    out.employees = (s.employees || []).map(e => ({ active: true, permissions: [], actions: {}, username: "", passwordHash: "", passwordSalt: "", ...e, actions: normalizeActions(e) }));
    const fee = Number(out.settings.deliveryFee);
    out.settings.deliveryFee = Number.isFinite(fee) && fee >= 0 ? fee : DEFAULT_DELIVERY_FEE;
    out.settings.customization = { ...defaultCustomization(), ...(out.settings.customization && typeof out.settings.customization === "object" ? out.settings.customization : {}) };
    out.settings.customization.colors = { ...defaultCustomization().colors, ...((out.settings.customization && out.settings.customization.colors) || {}) };
    out.settings.customization.labels = { ...((out.settings.customization && out.settings.customization.labels) || {}) };
    out.settings.customization.buttonPermissions = { ...((out.settings.customization && out.settings.customization.buttonPermissions) || {}) };
    return ensureYoucefAdmin(out);
  }
  function normalizeActions(e) { return e.actions || { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }; }
  function ensureYoucefAdmin(data) { if (data.employees && data.employees.length) return data; const fullActions = { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }; data.employees = [{ id: uid(), name: "Youcef", username: "Youcef", role: ADMIN_ROLE, active: true, permissions: pages.slice(), actions: fullActions, passwordSalt: "a062eHood4LOi/CwRgk8DA==", passwordHash: "LhXcGI1HaY7YLbDO+AOKGpHWfb6S1yL5MAfwtf85jsA=" }]; return data; }
  function hashPassword(password, salt = b64(crypto.getRandomValues(new Uint8Array(16)))) { return crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]).then(key => crypto.subtle.deriveBits({ name: "PBKDF2", salt: fromB64(salt), iterations: 120000, hash: "SHA-256" }, key, 256)).then(bits => ({ salt, hash: b64(bits) })); }
  async function checkPassword(employee, password) { if (employee.passwordHash && employee.passwordSalt) { const result = await hashPassword(password, employee.passwordSalt); return result.hash === employee.passwordHash; } if (employee.password) { const valid = employee.password === password; if (valid) { const result = await hashPassword(password); employee.passwordHash = result.hash; employee.passwordSalt = result.salt; delete employee.password; markDirty("employees"); await save(); } return valid; } return false; }
  async function protectLegacyPasswords() { let changed = false; for (const employee of state.employees) { if (employee.password && !employee.passwordHash) { const result = await hashPassword(employee.password); employee.passwordHash = result.hash; employee.passwordSalt = result.salt; delete employee.password; changed = true; } } if (changed) { markDirty("employees"); await save(); } }
  let state, page = "dashboard", cart = [], modal = null, currentUser = null, loginBusy = false, saleSubmitting = false;
  function isSuperAdmin(user = currentUser) {
    const role = String(user?.role || "").trim().toLowerCase();
    return role === SUPER_ADMIN_ROLE.toLowerCase() || role === "super admin" || role === "super administrateur" || role === "superadmin" || role === "super-administrateur" || role === ADMIN_ROLE.toLowerCase() || role === "admin" || role === "administrateur" || role === t("admin").toLowerCase();
  }
  function isAdmin(user = currentUser) { return isSuperAdmin(user); }
  function canPage(name, user = currentUser) { return !!user && (isAdmin(user) || (user.permissions || []).includes(name)); }
  function canAction(action, user = currentUser) { return !!user && (isAdmin(user) || (user.actions || {})[action] === true); }
  const dirtySections = new Set();
  let lastSyncStale = false, lastSyncWarning = "", lastStateOk = false, booted = false;
  function markDirty(...keys) { for (const key of keys.flat()) if (key) dirtySections.add(key); }
  function readSession() { return currentUser && currentUser.active !== false ? currentUser : null; }
  function setSession(user) { currentUser = user; }
  function setSessionToken(token) { try { const key = "dz_session_token"; if (token) sessionStorage.setItem(key, String(token)); else sessionStorage.removeItem(key); } catch {} }
  function getSessionToken() { try { return String(sessionStorage.getItem("dz_session_token") || ""); } catch { return ""; } }
  function authHeaders() { const headers = { "Content-Type": "application/json" }; const token = getSessionToken(); if (token) headers["Authorization"] = "Bearer " + token; return headers; }
  async function apiLogin(username, password) {
    let response;
    try {
      response = await fetch(API_BASE + "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
    } catch {
      throw new Error("Impossible de contacter le serveur pour la connexion. Vérifiez votre connexion.");
    }
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.ok || !payload.token) {
      const msg = (payload && payload.error) ? String(payload.error) : "Échec de connexion serveur.";
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }
    setSessionToken(payload.token);
    return payload.user || null;
  }
  async function apiLogout() {
    const token = getSessionToken();
    if (!token) return;
    try {
      await fetch(API_BASE + "/api/logout", { method: "POST", headers: authHeaders(), body: JSON.stringify({}) });
    } catch {}
  }
  function setupNeeded() { const employees = Array.isArray(state.employees) ? state.employees : []; const admin = employees.find(e => isAdmin(e) && e.active !== false) || employees.find(e => e.active !== false) || employees[0] || null; return !admin; }
  async function logout() { /* Login removed by explicit owner request. */ return; }
  function showConnectionError(message) { document.getElementById("app").innerHTML = `<main class="auth-page"><div class="auth-card"><div class="auth-card-logo"><img src="${esc(STORE_LOGO_URL)}" alt="DZ Legends Pizza"></div><h1>Connexion au serveur impossible</h1><p class="auth-subtitle">${esc(message || "Le serveur est inaccessible. Vérifiez votre connexion internet.")}</p><button class="btn primary auth-submit" onclick="location.reload()">Réessayer</button></div></main>`; }
  function toast(message, type = "ok") {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
    el.textContent = String(message || "");
    el.className = "toast show " + (type === "error" ? "error" : "ok");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.classList.remove("show"); }, 2600);
  }
  function fail(message) { toast(message, "error"); }
  function setFavicon(image) { let link = document.querySelector("link[data-dz-favicon]"); if (!link) { link = document.createElement("link"); link.rel = "icon"; link.dataset.dzFavicon = "true"; document.head.append(link); } if (image) { link.type = "image/png"; link.sizes = "64x64"; link.href = image; } else { link.type = "image/svg+xml"; link.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2317191a'/%3E%3Cpath d='M32 10 38 26 54 32 38 38 32 54 26 38 10 32 26 26Z' fill='%23f5c64c'/%3E%3C/svg%3E"; } }
  function brandMark() { const logo = (state && state.settings && (state.settings.customization?.logo || state.settings.logo)) || STORE_LOGO_URL; return `<img class="brand-logo" src="${esc(logo)}" alt="DZ Legends Pizza">`; }
  function authBackground() { return `<div class="auth-orb orb-one"></div><div class="auth-orb orb-two"></div><div class="auth-grid"></div>`; }
  function showLogin(message = "") { document.body.classList.toggle("dark", (state.settings.theme || "dark") !== "light"); setFavicon(state.settings.favicon64 || state.settings.logo); document.documentElement.lang = language; document.documentElement.dir = isRTL() ? "rtl" : "ltr"; const remembered = ""; document.getElementById("app").innerHTML = `<main class="auth-page">${authBackground()}<section class="auth-visual"><div class="auth-logo"><img src="${esc(STORE_LOGO_URL)}" alt="DZ Legends Pizza"></div><div class="auth-title">DZ LEGENDS<br><span>PIZZA</span></div><p>${t("local")}</p>${state.settings.loginGif ? `<div class="login-gif"><img src="${state.settings.loginGif}" alt="Animation personnalisée"></div>` : `<div class="login-art"><svg viewBox="0 0 240 180" aria-hidden="true"><circle cx="120" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="2"/><path d="M62 96c18-43 98-43 116 0-26 27-90 27-116 0Z" fill="#d6a928"/><path d="M75 96c16 16 74 16 90 0" fill="none" stroke="#5a4211" stroke-width="5"/><circle cx="96" cy="86" r="7" fill="#211b0d"/><circle cx="144" cy="86" r="7" fill="#211b0d"/></svg></div>`}<label class="gif-upload">${t("gifUpload")}<input id="login-gif" type="file" accept="image/gif,image/png,image/jpeg" hidden></label></section><section class="auth-card"><div class="auth-card-logo"><img src="${esc(STORE_LOGO_URL)}" alt="DZ Legends Pizza"></div><h1>${t("login") === "تسجيل الدخول" ? "Bienvenue chez DZ Legends Pizza" : "Bienvenue chez DZ Legends Pizza"}</h1><p class="auth-subtitle">${t("offlineNote")}</p>${message ? `<div class="auth-error" role="alert">${esc(message)}</div>` : ""}<form id="login-form"><div class="field icon-field"><label for="login-user">${t("username")}</label><span>◉</span><input id="login-user" name="username" autocomplete="username" required value="${remembered}"></div><div class="field icon-field"><label for="login-password">${t("password")}</label><span>◆</span><input id="login-password" name="password" type="password" autocomplete="current-password" required><button type="button" class="password-toggle" id="show-password" aria-label="Afficher le mot de passe">Voir</button></div><button class="btn primary auth-submit" type="submit" id="login-submit">${t("login")}</button></form><p class="security-note">${t("offlineNote")}</p></section></main>`; document.getElementById("login-form").onsubmit = login; document.getElementById("show-password").onclick = () => { const p = document.getElementById("login-password"); p.type = p.type === "password" ? "text" : "password"; document.getElementById("show-password").textContent = p.type === "password" ? "Voir" : "Masquer"; }; document.getElementById("login-gif").onchange = uploadLoginGif; }
  function showSetup(message = "") { document.body.classList.toggle("dark", (state.settings.theme || "dark") !== "light"); setFavicon(state.settings.favicon64 || state.settings.logo); document.documentElement.lang = language; document.documentElement.dir = isRTL() ? "rtl" : "ltr"; document.getElementById("app").innerHTML = `<main class="auth-page setup-page">${authBackground()}<section class="auth-card setup-card"><div class="auth-card-logo"><img src="${esc(STORE_LOGO_URL)}" alt="DZ Legends Pizza"></div><div class="setup-badge">${t("firstInstall")}</div><h1>${t("setupAdmin")}</h1><p class="auth-subtitle">${t("adminSetupText")}</p>${message ? `<div class="auth-error">${esc(message)}</div>` : ""}<form id="setup-form"><div class="field"><label>${t("name")}</label><input name="name" required autocomplete="name"></div><div class="field"><label>${t("username")}</label><input name="username" required autocomplete="username" minlength="3"></div><div class="form-row"><div class="field"><label>${t("password")}</label><input name="password" required type="password" minlength="8" autocomplete="new-password"></div><div class="field"><label>${t("passwordConfirm")}</label><input name="confirm" required type="password" minlength="8" autocomplete="new-password"></div></div><button class="btn primary auth-submit" type="submit">${t("setupAdmin")}</button></form><p class="security-note">${t("passwordProtected")}</p></section></main>`; document.getElementById("setup-form").onsubmit = createAdmin; }
  async function uploadLoginGif(e) { const file = e.target.files[0]; if (!file) return; if (!/^image\/(gif|png|jpeg)$/.test(file.type) || file.size > 8 * 1024 * 1024) return fail(t("invalidGif")); const reader = new FileReader(); reader.onload = () => { state.settings.loginGif = reader.result; safeSave(() => { showLogin(); toast(t("saved")); }, "settings"); }; reader.readAsDataURL(file); }
  async function login(e) {
    e.preventDefault();
    if (loginBusy) return;
    loginBusy = true;
    const form = e.currentTarget;
    const button = document.getElementById("login-submit");
    const username = String(new FormData(form).get("username") || "").trim();
    button.disabled = true;
    button.textContent = t("loading");
    const password = String(new FormData(form).get("password") || "");
    const user = state.employees.find(x => x.username?.toLowerCase() === username.toLowerCase());
    try {
      if (!user || user.active === false || !(await checkPassword(user, password))) throw new Error(t("invalidCredentials"));
      if (ENABLE_LOGIN) {
        await apiLogin(username, password);
      }
      setSession(user);
      page = routePage() || "dashboard";
      history.replaceState(null, "", `#/${page}`);
      layout();
      toast(`${t("welcomeUser")}, ${user.name}`);
    } catch (error) {
      const msg = error && error.status === 401 ? t("invalidCredentials") : (error && error.message) || t("invalidCredentials");
      showLogin(msg);
    } finally {
      loginBusy = false;
    }
  }
  async function createAdmin(e) { e.preventDefault(); const f = new FormData(e.currentTarget), name = String(f.get("name") || "").trim(), username = String(f.get("username") || "").trim(), password = String(f.get("password") || ""), confirm = String(f.get("confirm") || ""); if (!name || username.length < 3) return showSetup(t("usernameLength")); if (password.length < 8) return showSetup(t("passwordLength")); if (password !== confirm) return showSetup(t("passwordsMismatch")); if (state.employees.some(x => x.username?.toLowerCase() === username.toLowerCase())) return showSetup(t("identifierExists")); const hashed = await hashPassword(password); state.employees.push({ id: uid(), name, username, role: ADMIN_ROLE, active: true, permissions: pages.slice(), actions: { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }, passwordHash: hashed.hash, passwordSalt: hashed.salt }); markDirty("employees"); await save(); setSession(state.employees.at(-1)); page = "dashboard"; layout(); toast(t("saved")); }
  function routePage() { const requested = location.hash.replace(/^#\//, ""); return pages.includes(requested) && canPage(requested) ? requested : null; }
  function restoreMobileNavScroll(nav, left) {
    if (!nav || left == null) return;
    nav.style.scrollSnapType = "none";
    nav.scrollLeft = left;
    if (nav.dataset.scrollRestoreBound === "1") return;
    nav.dataset.scrollRestoreBound = "1";
    let startX = 0, startScroll = left, dragged = false;
    const resumeSnap = () => { nav.style.scrollSnapType = ""; };
    const onStart = e => { startX = e.clientX ?? e.touches?.[0]?.clientX ?? 0; startScroll = nav.scrollLeft; dragged = false; };
    const onMove = e => { const x = e.clientX ?? e.touches?.[0]?.clientX ?? startX; if (Math.abs(x - startX) > 3 || nav.scrollLeft !== startScroll) dragged = true; };
    const onEnd = () => { if (dragged) resumeSnap(); };
    nav.addEventListener("pointerdown", onStart, { passive: true });
    nav.addEventListener("pointermove", onMove, { passive: true });
    nav.addEventListener("pointerup", onEnd, { passive: true });
    nav.addEventListener("pointercancel", onEnd, { passive: true });
    nav.addEventListener("touchstart", onStart, { passive: true });
    nav.addEventListener("touchmove", onMove, { passive: true });
    nav.addEventListener("touchend", onEnd, { passive: true });
    nav.addEventListener("wheel", resumeSnap, { passive: true });
    nav.addEventListener("keydown", resumeSnap);
  }
  function layout() {
    // Login removed: keep unrestricted access.
    if (!currentUser || currentUser.id !== "__local_owner__") {
      currentUser = {
        id: "__local_owner__",
        name: "DZ Legends",
        username: "local",
        role: SUPER_ADMIN_ROLE,
        active: true,
        permissions: pages.slice(),
        actions: { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }
      };
    }
    let allowed = pages.filter(p => canPage(p));
    if (!allowed.length) allowed = pages.slice();
    if (!allowed.includes(page)) page = allowed[0] || "dashboard";
    const labelsMap = labels();
    const app = document.getElementById("app");
    const previousNav = app.querySelector(".nav");
    const wasRTL = document.documentElement.dir === "rtl";
    const willRTL = isRTL();
    const rawNavScrollLeft = previousNav && window.matchMedia("(max-width:768px)").matches ? previousNav.scrollLeft : null;
    const navScrollLeft = rawNavScrollLeft === null ? null : (wasRTL === willRTL ? rawNavScrollLeft : -rawNavScrollLeft);
    document.body.classList.toggle("dark", (state.settings.theme || "dark") !== "light");
    setFavicon(state.settings.favicon64 || state.settings.logo);
    document.documentElement.lang = language;
    document.documentElement.dir = willRTL ? "rtl" : "ltr";

    const navHTML = allowed.map(p => `<button class="${page === p ? "active" : ""}" data-page="${p}">${labelsMap[p]}</button>`).join("");
    const topHTML = `<header class="top"><div><h1>${labelsMap[page]}</h1><p>${page === "dashboard" ? t("welcome") : t("local")}</p></div><div class="actions">${languageSwitcher()}<button class="btn" id="theme">${(state.settings.theme || "dark") === "dark" ? t("themeLight") : t("themeDark")}</button><button class="profile-trigger" id="profile-trigger"><span class="avatar">${esc((currentUser.name || "?")[0].toUpperCase())}</span><span>${esc(currentUser.name)}<small>${esc(currentUser.role)}</small></span>⌄</button><button class="btn primary" id="quick">＋ ${t("quick")}</button></div><div class="profile-menu" id="profile-menu"><strong>${esc(currentUser.name)}</strong><span>Accès direct</span></div></header>`;

    if (!app.querySelector(".shell") || !previousNav) {
      app.innerHTML = `<div class="ambient-bg" aria-hidden="true"><i></i><i></i><i></i></div><div class="shell"><aside class="side"><div class="brand"><span class="brand-mark">${brandMark()}</span><span class="brand-name">DZ LEGENDS PIZZA</span><small>${t("subtitle")}</small></div><nav class="nav">${navHTML}</nav><div class="side-note" id="sync-status"><span id="sync-label">Chargement...</span></div></aside><main class="main"><div class="mobile-top"><span class="mobile-logo"><img class="mobile-logo-img" src="${esc(STORE_LOGO_URL)}" alt="DZ Legends Pizza"></span><span class="mobile-brand">DZ LEGENDS PIZZA</span><span id="sync-label-mobile" class="sync-pill">Connexion…</span></div>${topHTML}<button class="mobile-cart-fab" id="mobile-cart" hidden title="${t("cart")}">🛒<span id="mobile-cart-count">0</span></button><section id="content"></section></main></div>`;
    } else {
      const nav = previousNav;
      const buttons = [...nav.querySelectorAll("button[data-page]")];
      const samePages = buttons.length === allowed.length && buttons.every((b, i) => b.dataset.page === allowed[i]);
      if (samePages) {
        buttons.forEach(b => { b.textContent = labelsMap[b.dataset.page]; b.classList.toggle("active", b.dataset.page === page); });
        if (navScrollLeft !== null && wasRTL !== willRTL) restoreMobileNavScroll(nav, navScrollLeft);
      } else {
        nav.innerHTML = navHTML;
        if (navScrollLeft !== null) restoreMobileNavScroll(nav, navScrollLeft);
      }
      const brandSmall = app.querySelector(".brand small");
      if (brandSmall) brandSmall.textContent = t("subtitle");
      const oldTop = app.querySelector(".top");
      if (oldTop) oldTop.outerHTML = topHTML;
      app.querySelector("#mobile-cart")?.setAttribute("title", t("cart"));
    }

    document.querySelectorAll("[data-page]").forEach(b => {
      const rememberScroll = () => { const nav = b.closest(".nav"); if (nav && nav.dataset.tapScroll === undefined) nav.dataset.tapScroll = String(nav.scrollLeft); };
      b.onpointerdown = rememberScroll;
      b.ontouchstart = rememberScroll;
      b.onclick = () => {
        const previousNav = b.closest(".nav");
        const savedScroll = previousNav && previousNav.dataset.tapScroll !== undefined ? Number(previousNav.dataset.tapScroll) : null;
        page = b.dataset.page;
        location.hash = `#/${page}`;
        layout();
        const currentNav = document.querySelector(".nav");
        if (currentNav) delete currentNav.dataset.tapScroll;
        if (savedScroll !== null && currentNav && window.matchMedia("(max-width:768px)").matches) restoreMobileNavScroll(currentNav, savedScroll);
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch {}
      };
    });
    document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => setLanguage(b.dataset.lang));
    document.getElementById("theme").onclick = () => { state.settings.theme = (state.settings.theme || "dark") === "dark" ? "light" : "dark"; safeSave(layout, "settings"); };
    document.getElementById("quick").onclick = () => { if (!canPage("pos")) return fail(t("noAccessPos")); page = "pos"; layout(); };
    document.getElementById("profile-trigger").onclick = () => document.getElementById("profile-menu").classList.toggle("open");
    const logoutBtn = document.getElementById("logout"); if (logoutBtn) logoutBtn.onclick = () => {};
    const cartButton = document.getElementById("mobile-cart");
    if (cartButton) cartButton.onclick = () => { if (page !== "pos") { page = "pos"; location.hash = "#/pos"; layout(); } document.getElementById("cart")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
    try { render(); } catch (error) { console.error("RENDER FAILED:", error); document.getElementById("content").innerHTML = `<div class="panel"><h2>${t("noData")}</h2><p class="muted">${esc(error.message || "Erreur d’affichage")}</p></div>`; }
  }
  function isCancelledOrder(o) {
    const status = String(o.status || "").trim().toLowerCase();
    return ["inactif", "inactive", "annulée", "annulee", "annulé", "annule", "cancelled", "canceled", "refunded", "remboursée", "remboursee", "remboursé", "rembourse", "غير نشط", "ملغية", "ملغي", "مستردة"].includes(status);
  }
  function activeOrders() { const cutoff = state.settings?.reportResetAt ? new Date(state.settings.reportResetAt).getTime() : 0; return state.orders.filter(o => !isCancelledOrder(o) && new Date(o.date).getTime() >= cutoff); }
  function unitProfit(price, cost) { return (Number(price) || 0) - (Number(cost) || 0); }
  function itemProfit(i) {
    const stored = Number(i.profit);
    const unit = Number.isFinite(stored) ? stored : unitProfit(i.price, i.cost);
    return unit * (Number(i.qty) || 0);
  }
  function orderProductProfit(o) {
    const stored = Number(o.productProfit);
    return Number.isFinite(stored) ? stored : (o.items || []).reduce((a, i) => a + itemProfit(i), 0);
  }
  function productProfitFor(list) { return list.reduce((a, o) => a + orderProductProfit(o), 0); }
  function productProfit() { return productProfitFor(activeOrders()); }
  function productProfitToday() { const day = today(); return productProfitFor(activeOrders().filter(o => String(o.date || "").slice(0, 10) === day)); }
  function productProfitLast(days) { const since = Date.now() - days * 86400000; return productProfitFor(activeOrders().filter(o => new Date(o.date).getTime() >= since)); }
  function dayRevenue() { const day = today(); return activeOrders().filter(o => String(o.date || "").slice(0, 10) === day).reduce((a, o) => a + Number(o.total || 0), 0); }
  function dayCost() { const day = today(); return activeOrders().filter(o => String(o.date || "").slice(0, 10) === day).reduce((a, o) => a + (o.items || []).reduce((b, i) => b + (Number(i.cost) || 0) * (Number(i.qty) || 0), 0), 0); }
  function dayEmployeePayments() { const day = today(); return (state.employeePayments || []).filter(p => String(p.paymentDate || p.workDate || "").slice(0, 10) === day).reduce((a, p) => a + (Number(p.amount) || 0), 0); }
  function dayNetProfit() { return dayRevenue() - dayCost() - dayEmployeePayments(); }
  function profitByProduct(list = activeOrders()) {
    const rows = new Map();
    list.forEach(o => (o.items || []).forEach(i => {
      const key = i.name || i.id || t("products");
      const row = rows.get(key) || { name: key, qty: 0, revenue: 0, profit: 0 };
      const qty = Number(i.qty) || 0;
      row.qty += qty;
      row.revenue += (Number(i.price) || 0) * qty;
      row.profit += itemProfit(i);
      rows.set(key, row);
    }));
    return [...rows.values()].sort((a, b) => b.profit - a.profit);
  }
  function profitRanking(limit = 5) {
    const rows = profitByProduct().slice(0, limit);
    return rows.length ? table(rows.map(x => [esc(x.name), x.qty, money(x.profit)]), [t("products"), t("quantityField"), t("productProfit")]) : `<div class="empty">${t("noSales")}</div>`;
  }
  function totalSales() { return activeOrders().reduce((a, o) => a + Number(o.total), 0); }
  function revenue() { return totalSales(); }
  function costs() { return activeOrders().reduce((a, o) => a + (o.items || []).reduce((b, i) => b + (Number(i.cost) || 0) * (Number(i.qty) || 0), 0), 0); }
  function expensesTotal() { const cutoff = state.settings?.reportResetAt ? new Date(state.settings.reportResetAt).getTime() : 0; return state.expenses.filter(e => new Date(e.date || 0).getTime() >= cutoff).reduce((a, e) => a + Number(e.amount || 0), 0); }
  function profit() { return revenue() - costs() - expensesTotal(); }
  function table(rows, heads) { return `<div class="table-wrap"><table class="table"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${heads.length}"><div class="empty">${t("noData")}</div></td></tr>`}</tbody></table></div>`; }
  function chart() { const vals = Array(7).fill(0), now = new Date(); activeOrders().forEach(o => { const d = Math.floor((now - new Date(o.date)) / 86400000); if (d >= 0 && d < 7) vals[6 - d] += Number(o.total); }); const max = Math.max(...vals, 1); return `<div class="chart"><div class="bars">${vals.map((v, i) => `<div class="bar" style="height:${Math.max(3, v / max * 100)}%" title="${money(v)}"><span>${new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(language === "ar" ? "ar-DZ" : "fr-DZ", { weekday: "short" })}</span></div>`).join("")}</div></div>`; }
  function dashboard() {
    const recent = state.orders.slice(-6).reverse();
    const sold = {};
    activeOrders().forEach(o => (o.items || []).forEach(i => sold[i.name] = (sold[i.name] || 0) + Number(i.qty || 0)));
    const best = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const day = today();
    return `<div class="grid cards"><div class="card"><span class="label">Stock de pâte à pizza</span><strong>${Number(state.doughStock || 0)} boules</strong><span class="muted">${Number(state.doughStock || 0) <= Number(state.settings.doughLowStockThreshold ?? 10) ? "⚠ Stock faible" : "Stock disponible"}</span><button class="btn" id="manage-dough-stock" type="button">Gérer le stock</button></div><div class="card"><span class="label">${t("dayCost")}</span><strong>${money(dayCost())}</strong><span class="muted">${day}</span></div><div class="card"><span class="label">${t("dayNetProfit")}</span><strong>${money(dayNetProfit())}</strong><span class="muted">${day}</span></div></div><div class="grid two" style="margin-top:18px"><div class="panel"><h2>${t("sevenDays")}</h2>${chart()}</div><div class="panel"><h2>${t("bestSales")}</h2>${best.length ? table(best.map(x => [esc(x[0]), `${x[1]}`]), [t("products"), t("quantityField")]) : `<div class="empty">${t("noSales")}</div>`}</div></div><div class="panel" style="margin-top:18px"><h2>${t("bestProfitProducts")}</h2>${profitRanking(5)}</div><div class="panel" style="margin-top:18px"><h2>${t("recentOrders")}</h2>${table(recent.map(o => [new Date(o.date).toLocaleDateString(language === "ar" ? "ar-DZ" : "fr-DZ"), o.items.map(i => `${esc(i.name)} ×${i.qty}`).join(", "), money(o.total), `<span class="tag ${isCancelledOrder(o) ? "red" : ""}">${esc(o.status)}</span>`]), [t("date"), t("itemField"), t("total"), t("status")])}</div>`;
  }
  function productCard(p) { return `<article class="product" data-product="${p.id}">${p.image ? `<img src="${p.image}" alt="${esc(p.name)}">` : `<div class="placeholder">${t("noImage")}</div>`}<h3>${esc(p.name)}</h3><div class="price">${money(p.price)}</div><small class="muted">${esc(p.category || t("noCategory"))}</small>${!p.available ? `<span class="tag red">${t("unavailable")}</span>` : ""}</article>`; }
  function productsHTML(list) { return list.length ? list.map(productCard).join("") : `<div class="empty">${t("noProducts")}</div>`; }
  function pos() { const cats = [...new Set(state.products.map(p => p.category).filter(Boolean))]; return `<div class="grid two"><div><div class="panel"><div class="actions pos-tools"><h2>${t("posTitle")}</h2><input id="pos-search" placeholder="${t("search")}…"><select id="pos-category"><option value="">${t("all")}</option>${cats.map(c => `<option>${esc(c)}</option>`).join("")}</select></div><div class="product-grid" id="pos-products">${productsHTML(state.products.filter(p => p.available))}</div></div></div><div class="panel cart"><h2>${t("cart")}</h2><div id="cart">${cartHTML()}</div><button class="btn primary full" id="pay">${t("pay")}</button></div></div>`; }
  function cartHTML() { return cart.length ? cart.map((x, i) => `<div class="cart-row"><span>${esc(x.name)}<small> × ${x.qty}</small></span><strong>${money(x.price * x.qty)}</strong><div class="qty"><button type="button" data-qty="${i}" data-delta="-1" aria-label="${t("quantityField")} ${esc(x.name)}">−</button><button type="button" data-qty="${i}" data-delta="1" aria-label="${t("quantityField")} ${esc(x.name)}">＋</button><button type="button" data-remove="${i}" aria-label="${t("delete")} ${esc(x.name)}">×</button></div></div>`).join("") + `<div class="cart-total"><span>${t("total")}</span><span>${money(cart.reduce((a, x) => a + x.price * x.qty, 0))}</span></div><button type="button" class="btn danger full" id="clear-cart">${t("clearCart")}</button>` : `<div class="empty">${t("emptyCart")}</div>`; }
  function productRows() { return state.products.map(p => [`<div class="thumb">${p.image ? `<img src="${p.image}" alt="">` : t("noImage")}</div>`, `<strong>${esc(p.name)}</strong><small>${esc(p.description || t("noDescription"))}</small>`, esc(p.category || "—"), money(p.price), money(p.cost), `<span class="profit-value">${money(unitProfit(p.price, p.cost))}</span>`, p.available ? `<span class="tag">${t("available")}</span>` : `<span class="tag red">${t("unavailable")}</span>`, `<button class="btn" data-edit-product="${p.id}">${t("edit")}</button> <button class="btn danger" data-delete-product="${p.id}">${t("delete")}</button>`]); }
  function products() { return `<div class="panel"><div class="actions products-tools"><div><h2>${t("products")}</h2><p class="muted">${t("premium")}</p></div><button class="btn primary" id="add-product">＋ ${t("add")}</button></div><div class="filters"><input id="product-search" placeholder="${t("search")}…"><select id="product-filter"><option value="">${t("all")}</option>${state.categories.map(c => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join("")}</select></div><div id="product-table">${table(productRows(), [t("productImage"), t("products"), t("category"), t("price"), t("cost"), t("unitProfit"), t("availability"), t("actions")])}</div></div>`; }
  function categories() { return `<div class="panel"><div class="actions"><div><h2>${t("categories")}</h2><p class="muted">${t("premium")}</p></div><button class="btn primary" id="add-category">＋ ${t("add")}</button></div>${table(state.categories.map(c => [`<div class="thumb">${c.image ? `<img src="${c.image}" alt="">` : t("noImage")}</div>`, `<strong>${esc(c.name)}</strong>`, state.products.filter(p => p.category === c.name).length, `<button class="btn" data-edit-category="${c.id}">${t("edit")}</button> <button class="btn danger" data-delete-category="${c.id}">${t("delete")}</button>`]), [t("categoryImage"), t("categories"), t("categoryProducts"), t("actions")])}</div>`; }
  function orders() { return `<div class="panel"><div class="actions"><h2>${t("orders")}</h2><select id="order-filter"><option value="">${t("all")}</option><option>${t("active")}</option><option>${t("inactive")}</option><option>Remboursée</option></select></div><div id="orders-table">${ordersTable("")}</div></div>`; }
  function ordersTable(filter) {
    const list = state.orders.slice().reverse().filter(o => !filter || o.status === filter);
    return table(list.map(o => [
      "#" + esc(o.ticketNumber != null ? String(o.ticketNumber) : String(o.id).slice(0, 8).toUpperCase()),
      new Date(o.date).toLocaleString(language === "ar" ? "ar-DZ" : "fr-DZ"),
      o.items.map(i => `${esc(i.name)} x${i.qty}`).join(", "),
      money(o.total),
      `<span class="tag ${o.status === "Annulée" ? "red" : ""}">${esc(o.status)}</span>`,
      esc(o.deliveryMethod || o.orderType || "-"),
      money(o.deliveryFee || 0),
      `<button class="btn" data-details="${o.id}">${t("details")}</button> <button class="btn" data-print="${o.id}">${t("print")}</button> ${o.status !== "Annulée" ? `<button class="btn danger" data-cancel="${o.id}">${t("cancelOrder")}</button>` : ""}`
    ]), ["Ticket", t("date"), t("itemField"), t("total"), t("status"), t("deliveryMethod"), t("deliveryFee"), t("actions")]);
  }
  function orderDetails(o) {
    if (!o) return;
    const items = o.items.map(i => `<tr><td class="name">${esc(i.name)}</td><td class="qty">${i.qty}</td><td class="price">${money(i.price)}</td><td class="total">${money(i.price * i.qty)}</td><td class="total">${money(itemProfit(i))}</td></tr>`).join("");
    const deliveryMethod = esc(o.deliveryMethod || o.orderType || "—");
    const subtotal = o.items.reduce((a, i) => a + Number(i.price) * Number(i.qty), 0);
    const deliveryFee = Number(o.deliveryFee || 0);
    const payable = Number(o.total ?? subtotal + deliveryFee);
    const body = `<div class="detail-grid">` +
      `<div><span>${t("orders")}</span><strong>#${esc(o.ticketNumber != null ? String(o.ticketNumber) : String(o.id).slice(0, 8).toUpperCase())}</strong></div>` +
      `<div><span>${t("date")}</span><strong>${new Date(o.date).toLocaleString(language === "ar" ? "ar-DZ" : "fr-DZ")}</strong></div>` +
      `<div><span>${t("status")}</span><strong>${esc(o.status)}</strong></div>` +
      `<div><span>${t("payment")}</span><strong>${esc(o.payment || t("cash"))}</strong></div>` +
      `<div><span>${t("deliveryMethod")}</span><strong>${deliveryMethod}</strong></div>` +
      `<div><span>${t("customer")}</span><strong>${esc(o.customerName || "—")}</strong></div>` +
      `<div><span>${t("phone")}</span><strong>${esc(o.customerPhone || "—")}</strong></div>` +
      `<div><span>${t("orderType")}</span><strong>${esc(o.orderType || "—")}</strong></div>` +
      `</div><table class="table"><thead><tr><th class="name">${t("itemField")}</th><th class="qty">${t("quantityField")}</th><th class="price">${t("price")}</th><th class="total">${t("total")}</th><th class="total">${t("productProfit")}</th></tr></thead><tbody>${items}</tbody></table>` +
      `<div class="totals"><div><span>${t("subtotal")}</span><strong>${money(subtotal)}</strong></div><div><span>${t("deliveryFee")}</span><strong>${money(deliveryFee)}</strong></div><div><span>${t("productProfit")}</span><strong>${money(isCancelledOrder(o) ? 0 : orderProductProfit(o))}</strong></div><div class="grand"><span>${t("total")}</span><strong>${money(payable)}</strong></div></div>`;
    openModal(t("orderDetails"), body, () => { printOrder(o); }, t("print"));
  }
  function expenses() { return `<div class="panel"><div class="actions"><div><h2>${t("expenses")}</h2><p class="muted">${t("premium")}</p></div><button class="btn primary" id="add-expense">＋ ${t("add")}</button></div><div class="filters"><input id="expense-date" type="date"><button class="btn" id="clear-expense-filter">${t("cancel")}</button></div><div id="expense-table">${expenseTable("")}</div></div>`; }
  function expenseTable(date) { const list = state.expenses.slice().reverse().filter(x => !date || x.date.slice(0, 10) === date); return table(list.map(x => [new Date(x.date).toLocaleDateString(language === "ar" ? "ar-DZ" : "fr-DZ"), esc(x.label), money(x.amount), `<button class="btn" data-edit-expense="${x.id}">${t("edit")}</button> <button class="btn danger" data-delete-expense="${x.id}">${t("delete")}</button>`]), [t("date"), t("label"), t("amount"), t("actions")]); }
  function reports() {
    return `<div class="grid cards"><div class="card"><span class="label">${t("revenue")}</span><strong>${money(revenue())}</strong></div><div class="card"><span class="label">${t("cost")}</span><strong>${money(costs())}</strong></div><div class="card"><span class="label">${t("expensesTotal")}</span><strong>${money(expensesTotal())}</strong></div><div class="card"><span class="label">${t("profit")}</span><strong>${money(profit())}</strong></div><div class="card"><span class="label">${t("productProfit")}</span><strong>${money(productProfit())}</strong></div></div>` +
      `<div class="panel" style="margin-top:18px"><h2>${t("profitPeriods")}</h2>${table([[t("profitToday"), money(productProfitToday())], [t("profitWeek"), money(productProfitLast(7))], [t("profitMonth"), money(productProfitLast(30))]], [t("date"), t("productProfit")])}</div>` +
      `<div class="panel" style="margin-top:18px"><h2>${t("bestProfitProducts")}</h2>${profitRanking(5)}</div>` +
      `<div class="panel" style="margin-top:18px"><div class="actions"><h2>${t("salesReport")}</h2><button class="btn" id="export-report">${t("exportCsv")}</button><button class="btn danger" id="reset-financial-reports">Réinitialiser les rapports financiers</button></div>${table(state.orders.map(o => [new Date(o.date).toLocaleDateString(language === "ar" ? "ar-DZ" : "fr-DZ"), o.items.length, money(o.deliveryFee || 0), money(o.total), money((o.items || []).reduce((a, i) => a + (Number(i.cost) || 0) * (Number(i.qty) || 0), 0)), money(isCancelledOrder(o) ? 0 : orderProductProfit(o)), esc(o.status)]), [t("date"), t("itemField"), t("deliveryFee"), t("revenue"), t("cost"), t("productProfit"), t("status")])}</div>`;
  }
  function deliveryFeeSettings() { const fee = configuredDeliveryFee(); return `<div class="panel"><div class="actions"><div><h2>${t("deliveryFee")}</h2><p class="muted">${t("deliveryFeeNote")}</p></div></div><form id="delivery-fee-form"><div class="field"><label>${t("deliveryFee")} (DA)</label><input name="deliveryFee" type="number" min="0" step="1" required value="${fee}"><small class="muted">${t("defaultFeeNote")}</small></div><div class="actions"><button class="btn primary" type="submit">${t("save")}</button><button class="btn" type="button" id="reset-delivery-fee">${t("resetDefaultFee")}</button></div></form></div>`; }
  function employees() {
    const paymentRows = (state.employeePayments || []).slice().sort((a,b)=>String(b.paymentDate||b.workDate||"").localeCompare(String(a.paymentDate||a.workDate||""))).map(p => [
      esc(p.employeeName || "—"),
      esc(p.workDate || "—"),
      esc((Number(p.workHours)||0) + "h " + (Number(p.workMinutes)||0) + "m"),
      esc(p.paymentDate || "—"),
      money(p.amount || 0),
      `<button class="btn" data-edit-payment="${p.id}">${t("edit")}</button> <button class="btn danger" data-delete-payment="${p.id}">${t("delete")}</button>`
    ]);
    return `<div class="panel"><div class="actions"><div><h2>${t("employees")}</h2><p class="muted">${t("permissionsNote")}</p></div><button class="btn primary" id="add-employee">＋ ${t("add")}</button></div>${table(state.employees.map(e => [esc(e.name), esc(e.username || "—"), esc(e.role), e.active ? `<span class="tag">${t("active")}</span>` : `<span class="tag red">${t("inactive")}</span>`, `<button class="btn" data-edit-employee="${e.id}">${t("edit")}</button> <button class="btn danger" data-delete-employee="${e.id}">${t("delete")}</button>`]), [t("name"), t("identifierField"), t("role"), t("status"), t("actions")])}</div>
    <div class="panel" style="margin-top:18px"><div class="actions"><div><h2>${t("employeePayments")}</h2><p class="muted">${t("paymentHistory")}</p></div><button class="btn primary" id="add-payment">＋ ${t("addPayment")}</button></div>${table(paymentRows, [t("employeeName"), t("workDate"), t("workHours"), t("paymentDate"), t("amountPaid"), t("actions")])}</div>`;
  }
  function settings() {
    const c = (state.settings.customization && state.settings.customization.colors) || defaultCustomization().colors;
    const labels = (state.settings.customization && state.settings.customization.labels) || {};
    const superBlock = isSuperAdmin() ? `
      <div class="panel" style="margin-top:18px"><h2>${t("superAdminPanel")}</h2><p class="muted">${t("superAdminOnly")}</p>
        <div class="grid two" style="margin-top:14px">
          <div class="field"><label>${t("backgroundImage")}</label><input id="custom-bg" type="file" accept="image/png,image/jpeg,image/webp"><div class="actions" style="margin-top:8px"><button class="btn" id="reset-bg" type="button">${t("resetBackground")}</button></div></div>
          <div class="field"><label>${t("faviconLabel")}</label><input id="custom-favicon" type="file" accept="image/png,image/jpeg,image/webp,image/x-icon,image/svg+xml"><div class="image-preview small-preview">${state.settings.customization?.favicon ? `<img src="${state.settings.customization.favicon}" alt="favicon">` : t("noLogo")}</div></div>
        </div>
        <div class="grid two">
          <div class="field"><label>${t("appLogo")}</label><input id="custom-logo" type="file" accept="image/png,image/jpeg,image/webp"><div class="image-preview small-preview">${(state.settings.customization?.logo || state.settings.logo) ? `<img src="${state.settings.customization?.logo || state.settings.logo}" alt="logo">` : t("noLogo")}</div></div>
          <div class="field"><label>${t("fontLabel")}</label><select id="custom-font"><option value="">Système</option><option value="Inter,ui-sans-serif,system-ui,sans-serif">Inter / Système</option><option value="Arial,Helvetica,sans-serif">Arial</option><option value="Georgia,serif">Georgia</option><option value="'Trebuchet MS',sans-serif">Trebuchet</option><option value="'Times New Roman',serif">Times New Roman</option><option value="Verdana,sans-serif">Verdana</option><option value="Tahoma,sans-serif">Tahoma</option></select></div>
        </div>
        <div class="panel" style="margin-top:14px"><h3 style="margin-top:0">${t("buttonNames")}</h3><div class="grid two">${[["dashboard",t("dashboard")],["pos",t("pos")],["orders",t("orders")],["products",t("products")],["categories",t("categories")],["expenses",t("expenses")],["reports",t("reports")],["deliveryFee",t("deliveryFee")],["employees",t("employees")],["settings",t("settings")]].map(([k,def])=>`<div class="field"><label>${esc(def)}</label><input data-label-key="${k}" value="${esc(labels[k]||"")}" placeholder="${esc(def)}"></div>`).join("")}</div><div class="actions" style="margin-top:10px"><button class="btn primary" id="save-labels" type="button">${t("save")}</button><button class="btn" id="reset-labels" type="button">${t("resetDefaults")}</button></div></div>
        <div class="panel" style="margin-top:14px"><h3 style="margin-top:0">${t("colorPicker")}</h3>
          <div class="color-picker-wrap">
            <div class="color-wheel-block"><canvas id="color-wheel" width="220" height="220" class="color-wheel"></canvas><canvas id="color-square" width="220" height="220" class="color-square"></canvas></div>
            <div class="color-controls">
              <div class="field"><label>${t("preview")}</label><div id="color-preview" class="color-preview" style="background:${esc(c.primary||'#d6a928')}"></div></div>
              <div class="field"><label>HEX</label><input id="color-hex" value="${esc(c.primary||'#d6a928')}" maxlength="7"></div>
              <div class="field"><label>Element</label><select id="color-target"><option value="primary">${t("primaryColor")}</option><option value="bg">${t("bgColor")}</option><option value="panel">${t("panelColor")}</option><option value="text">${t("textColor")}</option><option value="nav">${t("navColor")}</option><option value="line">Bordures</option><option value="muted">Texte secondaire</option></select></div>
              <div class="actions"><button class="btn primary" id="apply-color" type="button">${t("applyColors")}</button><button class="btn" id="reset-colors" type="button">${t("resetColors")}</button></div>
            </div>
          </div>
        </div>
        <div class="panel" style="margin-top:14px"><h3 style="margin-top:0">${t("permissionsControl")}</h3><p class="muted">Configurez l'accès par rôle (boutons/actions principaux).</p><div id="perm-grid" class="perm-grid"></div><div class="actions" style="margin-top:10px"><button class="btn primary" id="save-perms" type="button">${t("save")}</button></div></div>
      </div>` : "";
    return `<div class="grid two"><div class="panel"><h2>${t("settingsTitle")}</h2><form id="settings-form"><div class="field"><label>${t("name")}</label><input name="name" required value="${esc(state.settings.name)}"></div><div class="field"><label>${t("address")}</label><input name="address" value="${esc(state.settings.address)}"></div><div class="field"><label>${t("phone")}</label><input name="phone" value="${esc(state.settings.phone)}"></div><div class="field"><label>${t("logo")}</label><input name="logo" type="file" accept="image/png,image/jpeg,image/webp"><div class="image-preview small-preview">${state.settings.logo ? `<img src="${state.settings.logo}" alt="Logo">` : t("noLogo")}</div></div><button class="btn primary">${t("save")}</button></form></div><div class="panel"><h2>${t("localData")}</h2><p class="muted">${t("persistNote")}</p><div class="actions"><button class="btn" id="export">${t("backup")}</button><label class="btn">${t("restore")}<input id="import" type="file" accept="application/json" hidden></label><button class="btn" id="refresh">${t("refresh")}</button></div><p class="muted">${t("browserNote")}</p></div></div>      <div class="panel" id="data-management-panel" style="margin-top:18px;border:1px solid #f0d6a8">
        <h2>Gestion des données</h2>
        <p class="muted">Centre de gestion et de réinitialisation des données. Les produits, catégories, comptes employés/administrateurs, identifiants, permissions et paramètres ne sont jamais supprimés par ces actions.</p>
        <div class="alert" style="margin:12px 0;padding:12px;border-radius:12px;background:#fff8e8;border:1px solid #f0d6a8;color:#7a5a00">
          <strong>Attention :</strong> les suppressions sont irréversibles. Exportez une sauvegarde avant toute opération importante.
        </div>
        <div class="actions" style="margin-bottom:14px">
          <button class="btn" id="export-backup" type="button">Exporter une sauvegarde complète</button>
          <button class="btn" id="import-backup" type="button">Restaurer une sauvegarde</button>
          <button class="btn danger" id="open-reset-center" type="button">Réinitialisation des données</button>
        </div>
        <div class="grid two" style="gap:14px">
          <div class="field"><label>Périmètre de réinitialisation</label><select id="reset-scope"><option value="today">Aujourd'hui</option><option value="range">Plage de dates</option><option value="month">Mois</option><option value="all">Tout l'historique (réinitialisation complète)</option></select></div>
          <div class="field"><label>Date du jour (pour "Aujourd'hui")</label><input id="reset-today" type="date" value="${today()}"></div>
        </div>
        <div class="grid three" style="gap:14px">
          <div class="field"><label>Date début</label><input id="reset-from" type="date" value="${today()}"></div>
          <div class="field"><label>Date fin</label><input id="reset-to" type="date" value="${today()}"></div>
          <div class="field"><label>Mois</label><input id="reset-month" type="month" value="${today().slice(0,7)}"></div>
        </div>
        <div style="margin-top:10px">
          <label style="display:block;margin-bottom:8px;font-weight:600">Données à supprimer / réinitialiser</label>
          <div class="grid two" style="gap:8px">
            <label class="check"><input type="checkbox" class="reset-cat" value="orders" checked> Commandes + historique des ventes + bénéfices/CA liés</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="expenses" checked> Dépenses</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="employeePayments" checked> Paiements employés / historique des paiements</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="categories"> Catégories (les produits seront réaffectés)</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="products"> Articles / Produits (tous)</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="stockMovements"> Historique des mouvements de stock</label>
            <label class="check"><input type="checkbox" class="reset-cat" value="stock"> Quantités de stock (uniquement remise à zéro complète)</label>
          </div>
          <p class="muted" style="margin-top:8px">Les rapports/statistiques sont calculés à partir des données ci-dessus ; ils seront mis à jour automatiquement après suppression. Les produits, prix, coûts et quantités de stock ne sont pas modifiés sauf si vous cochez explicitement "Quantités de stock".</p>
        </div>
        <div id="reset-summary" class="panel" style="margin-top:14px;background:#fafafa">
          <strong>Résumé avant suppression</strong>
          <div id="reset-summary-body" class="muted" style="margin-top:8px">Sélectionnez un périmètre puis cliquez sur "Prévisualiser la suppression".</div>
        </div>
        <div class="actions" style="margin-top:14px">
          <button class="btn" id="preview-reset" type="button">Prévisualiser la suppression</button>
          <button class="btn danger" id="run-reset" type="button">Procéder à la réinitialisation</button>
        </div>
        <p class="muted" style="margin-top:10px">Réservé aux administrateurs autorisés. Seul le Super Administrateur peut effectuer une réinitialisation complète de tout l'historique.</p>
      </div>
      ${isSuperAdmin() ? `<div class="panel" style="margin-top:18px"><h2>Numérotation des tickets</h2><p class="muted">Le prochain ticket utilisera le numéro suivant. La réinitialisation ne supprime aucune commande ni aucune donnée.</p>
        <div class="actions" style="margin-top:10px"><button class="btn danger" id="reset-ticket-number" type="button">Réinitialiser la numérotation des tickets</button></div>
        <p class="muted" id="ticket-next-info" style="margin-top:10px"></p>
      </div>` : ""}${superBlock}`;
  }
  function render() { const content = document.getElementById("content"); content.innerHTML = page === "dashboard" ? dashboard() : page === "pos" ? pos() : page === "products" ? products() : page === "categories" ? categories() : page === "orders" ? orders() : page === "expenses" ? expenses() : page === "reports" ? reports() : page === "deliveryFee" ? deliveryFeeSettings() : page === "employees" ? employees() : settings(); bind(); }
  function bind() {
    document.getElementById("reset-financial-reports")?.addEventListener("click", () => confirmModal("Réinitialiser les rapports financiers ?", "Les anciennes commandes et tickets seront conservés dans l’historique, mais les rapports financiers repartiront de zéro.", () => { state.settings.reportResetAt = new Date().toISOString(); safeSave(() => { render(); toast("Nouvelle période comptable démarrée."); }, "settings"); }));
    document.getElementById("manage-dough-stock")?.addEventListener("click", () => openModal("Stock de pâte à pizza", `<p>Stock actuel : <strong>${Number(state.doughStock || 0)} boules</strong></p><div class="field"><label>Ajouter des boules préparées</label><input name="doughQty" type="number" min="1" step="1" required placeholder="Exemple : 30"></div><div class="field"><label>Seuil d’alerte</label><input name="doughThreshold" type="number" min="0" step="1" value="${Number(state.settings.doughLowStockThreshold ?? 10)}"></div>`, fd => { const qty = Math.floor(Number(fd.get("doughQty"))); const threshold = Math.floor(Number(fd.get("doughThreshold"))); if (!Number.isFinite(qty) || qty < 1 || !Number.isFinite(threshold) || threshold < 0) return false; const before = Number(state.doughStock || 0); state.doughStock = before + qty; state.settings.doughLowStockThreshold = threshold; state.doughStockMovements = [...(state.doughStockMovements || []), { id: uid(), date: new Date().toISOString(), type: "in", quantity: qty, before, after: state.doughStock }]; safeSave(() => { render(); toast("Stock de pâte mis à jour."); }, "doughStock", "doughStockMovements", "settings"); }));

    document.querySelectorAll("[data-product]").forEach(x => x.onclick = () => { const p = state.products.find(y => y.id === x.dataset.product); if (!p) return; if (!p.available) return fail(t("unavailableProduct")); const old = cart.find(i => i.id === p.id); old ? old.qty++ : cart.push({ ...p, qty: 1 }); render(); });
    document.querySelectorAll("[data-remove]").forEach(x => x.onclick = () => { cart.splice(Number(x.dataset.remove), 1); render(); });
    document.querySelectorAll("[data-qty]").forEach(x => x.onclick = () => { const i = Number(x.dataset.qty); cart[i].qty = Math.max(1, cart[i].qty + Number(x.dataset.delta)); render(); });
    const bindPosProducts = () => {
      document.querySelectorAll("#pos-products [data-product]").forEach(x => x.onclick = () => {
        const p = state.products.find(y => y.id === x.dataset.product);
        if (!p) return;
        if (!p.available) return fail(t("unavailableProduct"));
        const old = cart.find(i => i.id === p.id);
        if (old) old.qty++; else cart.push({ ...p, qty: 1 });
        render();
      });
    };
    const updatePos = () => {
      const q = (document.getElementById("pos-search")?.value || "").toLowerCase();
      const c = document.getElementById("pos-category")?.value || "";
      document.getElementById("pos-products").innerHTML = productsHTML(state.products.filter(p => p.available && p.name.toLowerCase().includes(q) && (!c || p.category === c)));
      bindPosProducts();
    };    document.getElementById("pos-search")?.addEventListener("input", updatePos); document.getElementById("pos-category")?.addEventListener("change", updatePos);
    document.getElementById("pay")?.addEventListener("click", () => { if (!cart.length) return fail(t("emptyCartMessage")); openPayment(); });
    document.getElementById("add-product")?.addEventListener("click", () => productModal());
    document.querySelectorAll("[data-edit-product]").forEach(x => x.onclick = () => productModal(state.products.find(p => p.id === x.dataset.editProduct)));
    document.querySelectorAll("[data-delete-product]").forEach(x => x.onclick = () => confirmModal(t("confirmDeleteProduct"), t("productHistorical"), () => { state.products = state.products.filter(p => p.id !== x.dataset.deleteProduct); safeSave(() => { render(); toast(t("productDeleted")); }, "products"); }));
    const filterProducts = () => { const q = (document.getElementById("product-search")?.value || "").toLowerCase(), c = document.getElementById("product-filter")?.value || ""; document.getElementById("product-table").innerHTML = table(state.products.filter(p => p.name.toLowerCase().includes(q) && (!c || p.category === c)).map(p => productRows().find((_, i) => state.products[i].id === p.id) || []), [t("productImage"), t("products"), t("category"), t("price"), t("cost"), t("unitProfit"), t("availability"), t("actions")]); bindProductActions(); };
    document.getElementById("product-search")?.addEventListener("input", filterProducts); document.getElementById("product-filter")?.addEventListener("change", filterProducts); bindProductActions();
    document.getElementById("add-category")?.addEventListener("click", () => categoryModal());
    document.querySelectorAll("[data-edit-category]").forEach(x => x.onclick = () => categoryModal(state.categories.find(c => c.id === x.dataset.editCategory)));
    document.querySelectorAll("[data-delete-category]").forEach(x => x.onclick = () => { const c = state.categories.find(y => y.id === x.dataset.deleteCategory); if (!c) return; if (state.products.some(p => p.category === c.name)) return confirmModal(t("confirmDeleteCategory"), t("categoryUsed"), () => deleteCategory(c)); confirmModal(t("confirmDeleteCategory"), t("categoryUsed"), () => deleteCategory(c)); });
    document.getElementById("add-expense")?.addEventListener("click", () => expenseModal());
    document.querySelectorAll("[data-edit-expense]").forEach(x => x.onclick = () => expenseModal(state.expenses.find(e => e.id === x.dataset.editExpense)));
    document.querySelectorAll("[data-delete-expense]").forEach(x => x.onclick = () => confirmModal(t("confirmDeleteExpense"), t("expenseRemoved"), () => { state.expenses = state.expenses.filter(e => e.id !== x.dataset.deleteExpense); safeSave(() => { render(); toast(t("expenseDeleted")); }, "expenses"); }));
    document.getElementById("expense-date")?.addEventListener("change", e => document.getElementById("expense-table").innerHTML = expenseTable(e.target.value));
    document.getElementById("clear-expense-filter")?.addEventListener("click", () => { document.getElementById("expense-date").value = ""; document.getElementById("expense-table").innerHTML = expenseTable(""); });
    document.getElementById("order-filter")?.addEventListener("change", e => document.getElementById("orders-table").innerHTML = ordersTable(e.target.value));
    document.querySelectorAll("[data-details]").forEach(x => x.onclick = () => orderDetails(state.orders.find(o => o.id === x.dataset.details)));
    document.querySelectorAll("[data-print]").forEach(x => x.onclick = () => printOrder(state.orders.find(o => o.id === x.dataset.print)));
    document.querySelectorAll("[data-cancel]").forEach(x => x.onclick = () => confirmModal(t("confirmCancelOrder"), t("confirmCancelOrder"), () => cancelOrder(x.dataset.cancel)));
    document.getElementById("add-employee")?.addEventListener("click", () => { if (canAction("add")) employeeModal(); else fail(t("cannotAddAdmin")); });
    document.getElementById("add-payment")?.addEventListener("click", () => { if (!canAction("add") && !canAction("financial") && !isAdmin()) return fail(t("noAccess")); paymentModal(); });
    document.querySelectorAll("[data-edit-payment]").forEach(x => x.onclick = () => { if (!canAction("edit") && !canAction("financial") && !isAdmin()) return fail(t("noAccess")); paymentModal((state.employeePayments||[]).find(p => p.id === x.dataset.editPayment)); });
    document.querySelectorAll("[data-delete-payment]").forEach(x => x.onclick = () => { if (!canAction("delete") && !canAction("financial") && !isAdmin()) return fail(t("noAccess")); const item = (state.employeePayments||[]).find(p => p.id === x.dataset.deletePayment); confirmModal(t("deletePayment"), t("paymentDeleted")+" ?", () => { state.employeePayments = (state.employeePayments||[]).filter(p => p.id !== item.id); safeSave(() => { render(); toast(t("paymentDeleted")); }, "employeePayments"); }); });
    bindSuperAdmin();
    bindDataManagement();
    document.querySelectorAll("[data-edit-employee]").forEach(x => x.onclick = () => { if (canAction("edit")) employeeModal(state.employees.find(e => e.id === x.dataset.editEmployee)); else fail(t("cannotEditAdmin")); });
    document.querySelectorAll("[data-delete-employee]").forEach(x => x.onclick = () => { const target = state.employees.find(e => e.id === x.dataset.deleteEmployee); if (!canAction("delete")) return fail(t("cannotDeleteAdmin")); if (isAdmin(target) && target.active !== false && state.employees.filter(e => isAdmin(e) && e.active !== false).length <= 1) return fail(t("adminProtected")); confirmModal(t("confirmDeleteEmployee"), t("employeeRemoved"), () => { state.employees = state.employees.filter(e => e.id !== x.dataset.deleteEmployee); safeSave(() => { render(); toast(t("employeeDeleted")); }, "employees"); }); });
    document.getElementById("export")?.addEventListener("click", exportData);
    document.getElementById("import")?.addEventListener("change", importData);
    document.getElementById("refresh")?.addEventListener("click", async () => { try { await refreshFromServer(true); } catch (error) { fail(error.message); showConnectionError(error.message); } });

    const resetTicketBtn = document.getElementById("reset-ticket-number");
    const ticketNextInfo = document.getElementById("ticket-next-info");
    if (ticketNextInfo) {
      const maxExisting = (state.orders || []).reduce((m,o)=>{ const n=Number(o&&o.ticketNumber); return Number.isInteger(n)&&n>m?n:m; },0);
      const next = Number(state.settings?.nextTicketNumber) || (maxExisting + 1) || 1;
      ticketNextInfo.textContent = "Prochain numéro de ticket : #" + next;
    }
    if (resetTicketBtn) resetTicketBtn.onclick = async () => {
      const ok1 = confirm("Réinitialiser la numérotation des tickets ?\n\nLe prochain nouveau ticket recommencera au numéro 1.\nLes tickets/commandes existants ne seront pas supprimés ni modifiés.");
      if (!ok1) return;
      const typed = prompt('Deuxième confirmation : tapez RESET TICKETS pour réinitialiser la numérotation.');
      if (typed !== "RESET TICKETS") { if (typed !== null) fail("Confirmation invalide. Réinitialisation annulée."); return; }
      resetTicketBtn.disabled = true;
      try {
        const res = await fetch(API_BASE + "/api/ticket-number/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ confirmText: "RESET TICKETS" })
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok || !payload.ok) throw new Error(payload.error || "Échec de la réinitialisation.");
        state.settings.nextTicketNumber = payload.nextTicketNumber || 1;
        if (payload.adjustedBecauseExisting) {
          toast("Numérotation réinitialisée. Le prochain ticket sera #" + state.settings.nextTicketNumber + " (certains numéros existaient déjà).");
        } else {
          toast("Numérotation des tickets réinitialisée. Le prochain ticket sera #1.");
        }
        render();
      } catch (err) {
        console.error(err);
        fail(err.message || "Échec de la réinitialisation.");
      } finally {
        resetTicketBtn.disabled = false;
      }
    };
    document.getElementById("export-report")?.addEventListener("click", exportReport);
    const sf = document.getElementById("settings-form"); if (sf) sf.onsubmit = async e => { e.preventDefault(); const image = await readImage(sf.querySelector("[name=logo]")); if (image === false) return fail(t("invalidLogo")); const f = new FormData(sf), nextLogo = image || state.settings.logo; let icons = { favicon32: state.settings.favicon32, favicon64: state.settings.favicon64 }; if (image) { try { icons = await faviconSet(image); } catch { return fail(t("faviconError")); } } state.settings = { ...state.settings, name: String(f.get("name")).trim(), address: String(f.get("address") || "").trim(), phone: String(f.get("phone") || "").trim(), logo: nextLogo, ...icons }; safeSave(() => { setFavicon(state.settings.favicon64 || state.settings.logo); layout(); toast(image ? t("logoSaved") : t("settingsSaved")); }, "settings"); };
    const ff = document.getElementById("delivery-fee-form");
    if (ff) {
      ff.onsubmit = e => {
        e.preventDefault();
        const value = Number(new FormData(ff).get("deliveryFee"));
        if (!Number.isFinite(value) || value < 0) return fail(t("invalid"));
        state.settings.deliveryFee = value;
        safeSave(() => { render(); toast(t("deliveryFeeSaved")); }, "settings");
      };
      document.getElementById("reset-delivery-fee").onclick = () => { ff.querySelector("[name=deliveryFee]").value = String(DEFAULT_DELIVERY_FEE); };
    }
    updateCartBadge();
  }
  function updateCartBadge() { const button = document.getElementById("mobile-cart"); if (!button) return; const count = cart.reduce((a, x) => a + Number(x.qty || 0), 0); button.hidden = page !== "pos" || count === 0; const badge = document.getElementById("mobile-cart-count"); if (badge) badge.textContent = String(count); }
  function bindProductActions() { document.querySelectorAll("[data-edit-product]").forEach(x => x.onclick = () => productModal(state.products.find(p => p.id === x.dataset.editProduct))); document.querySelectorAll("[data-delete-product]").forEach(x => x.onclick = () => confirmModal(t("confirmDeleteProduct"), t("productHistorical"), () => { state.products = state.products.filter(p => p.id !== x.dataset.deleteProduct); safeSave(() => { render(); toast(t("productDeleted")); }, "products"); })); }
  function deleteCategory(c) { state.products.forEach(p => { if (p.category === c.name) p.category = t("noCategory"); }); state.categories = state.categories.filter(x => x.id !== c.id); safeSave(() => { render(); toast(t("deleted")); }, "categories", "products"); }
  function openPayment() {
    const subtotal = cart.reduce((a, x) => a + Number(x.price) * Number(x.qty), 0);
    const body = `<div class="checkout-summary"><div><span>${t("subtotal")}</span><strong data-checkout-subtotal>${money(subtotal)}</strong></div><div><span>${t("deliveryFee")}</span><strong data-checkout-fee>${money(0)}</strong></div><div class="grand"><span>${t("total")}</span><strong data-checkout-total>${money(subtotal)}</strong></div></div>` +
      `<div class="field"><label>${t("payment")}</label><input name="payment" value="${esc(t("cash"))}" readonly><small class="muted">${esc(t("cashOnly"))}</small></div>` +
      `<div class="field"><label>${t("deliveryMethod")}</label><select name="delivery"><option value="${esc(t("pickupStore"))}">${esc(t("pickupStore"))}</option><option value="${esc(t("outsideDelivery"))}">${esc(t("outsideDelivery"))}</option></select></div>` +
      `<div class="field" id="checkout-delivery-fee-field" style="display:none"><label>Frais de livraison pour cette vente (DA)</label><input name="customDeliveryFee" type="number" min="0" step="1" value="${configuredDeliveryFee()}"><small class="muted">Ce changement concerne cette commande فقط ولا يغيّر السعر الافتراضي في Paramètres.</small></div><div class="field" id="customer-phone-field" style="display:none"><label>${t("customerPhoneNumber")}</label><input name="customerPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0550 12 34 56" maxlength="20"></div>` +
      `<div class="field"><label>${t("received")}</label><input name="received" type="number" min="${subtotal}" value="${subtotal}"></div>`;
    openModal(t("pay"), body, async (fd, form) => {
      const received = Number(fd.get("received"));
      const deliveryMethod = String(fd.get("delivery") || t("pickupStore"));
      const deliveryFee = deliveryFeeFor(deliveryMethod);
      const payable = subtotal + deliveryFee;
      const customerPhone = String(fd.get("customerPhone") || "").trim();
      const isOutsideDelivery = deliveryMethod === t("outsideDelivery");
      if (isOutsideDelivery) {
        const digits = customerPhone.replace(/\D/g, "");
        const valid = /^\+?[0-9\s().-]{8,20}$/.test(customerPhone) && digits.length >= 8 && digits.length <= 15;
        if (!valid) return formError(form, t("invalidPhone"));
      }
      if (received < payable) return formError(form, t("invalid"));
      const items = cart.map(i => ({ id: i.id, name: i.name, price: i.price, cost: i.cost || 0, profit: unitProfit(i.price, i.cost || 0), qty: i.qty }));
      const productProfit = items.reduce((a, i) => a + i.profit * i.qty, 0);
      const order = { id: uid(), date: new Date().toISOString(), items, total: payable, deliveryFee, productProfit, status: t("active"), payment: String(fd.get("payment") || t("cash")), deliveryMethod, customerPhone: isOutsideDelivery ? customerPhone : "", received, change: received - payable };
      if (saleSubmitting) return false;
      const cartBackup = cart.map(item => ({ ...item }));
      let saved = false;
      saleSubmitting = true;
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      let savedOrder = null;
      try {
        const res = await fetch(API_BASE + "/api/orders/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order })
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok || !payload.ok || !payload.order) {
          throw new Error(payload.error || "Échec lors de l'enregistrement de la commande.");
        }
        savedOrder = payload.order;
        if (!savedOrder.doughStockApplied) {
          const doughUsed = (savedOrder.items || []).reduce((sum, item) => {
            const product = (state.products || []).find(p => p.id === item.id || p.name === item.name);
            return sum + Math.max(0, Number(product?.doughBalls || 0)) * Math.max(0, Number(item.qty || 0));
          }, 0);
          if (doughUsed > 0) {
            const before = Number(state.doughStock || 0);
            state.doughStock = Math.max(0, before - doughUsed);
            state.doughStockMovements = [...(state.doughStockMovements || []), { id: uid(), date: new Date().toISOString(), type: "out", quantity: Math.min(before, doughUsed), requested: doughUsed, before, after: state.doughStock, orderId: savedOrder.id }];
            if (doughUsed > before) fail(`تنبيه: استُهلكت ${doughUsed} بولة، والمخزون كان ${before} فقط.`);
            savedOrder.doughStockApplied = true;
            state.orders = [savedOrder, ...(state.orders || []).filter(o => o && o.id !== savedOrder.id)];
            markDirty("doughStock", "doughStockMovements", "orders");
            await save();
          }
        }
        state.orders = [savedOrder, ...(state.orders || []).filter(o => o && o.id !== savedOrder.id)];
        if (payload.nextTicketNumber && state.settings) state.settings.nextTicketNumber = payload.nextTicketNumber;
        saved = true;
        cart = [];
        page = "orders";
        layout();
        openModal(t("saleCompleted"), `<div class="sale-done"><div class="sale-done-icon">✓</div><div class="sale-done-id">Ticket #${esc(String(savedOrder.ticketNumber ?? String(savedOrder.id).slice(0, 8).toUpperCase()))}</div><div class="sale-done-total">${money(savedOrder.total)}</div><div class="sale-done-change">${t("change")} : ${money(savedOrder.change)}</div><p class="muted">${esc(t("saleDoneHint"))}</p></div>`, () => { Promise.resolve(printOrder(savedOrder)).catch(err => { console.error(err); fail("Impression impossible."); }); }, t("printTicket"));
        document.getElementById("modal-backdrop")?.querySelector(".modal")?.classList.add("modal-compact");
      } catch (_) {
        if (!saved) {
          cart = cartBackup;
          render();
          openPayment();
          fail((_ && _.message) || "Échec lors de l'enregistrement de la commande.");
        } else {
          fail("La vente est enregistrée, mais l'affichage a rencontré une erreur.");
        }
        return false;
      } finally {
        saleSubmitting = false;
      }
      return false;
    });
    const paymentForm = document.getElementById("modal-form");
    const deliverySelect = paymentForm?.querySelector("[name=delivery]");
    const feeNode = paymentForm?.querySelector("[data-checkout-fee]");
    const totalNode = paymentForm?.querySelector("[data-checkout-total]");
    const receivedInput = paymentForm?.querySelector("[name=received]");
    let receivedTouched = false;
    const markReceivedTouched = () => { receivedTouched = true; };
    receivedInput?.addEventListener("input", markReceivedTouched);
    receivedInput?.addEventListener("change", markReceivedTouched);
    const phoneField = paymentForm?.querySelector("#customer-phone-field");
    const feeField = paymentForm?.querySelector("#checkout-delivery-fee-field");
    const customFeeInput = paymentForm?.querySelector("[name=customDeliveryFee]");
    const phoneInput = paymentForm?.querySelector("[name=customerPhone]");
    const refreshTotals = () => {
      const isOutside = deliverySelect?.value === t("outsideDelivery");
      const fee = deliverySelect?.value === t("outsideDelivery") ? Math.max(0, Number(customFeeInput?.value ?? configuredDeliveryFee())) : 0;
      const payable = subtotal + fee;
      if (feeNode) feeNode.textContent = money(fee);
      if (totalNode) totalNode.textContent = money(payable);
      if (receivedInput) {
        receivedInput.min = String(payable);
        if (!receivedTouched || Number(receivedInput.value) < payable) {
          receivedInput.value = String(payable);
          receivedTouched = false;
        }
      }
      if (phoneField) phoneField.style.display = isOutside ? "" : "none";
      if (feeField) feeField.style.display = isOutside ? "" : "none";
      if (phoneInput) phoneInput.required = false;
    };
    if (deliverySelect) { deliverySelect.addEventListener("change", refreshTotals); deliverySelect.addEventListener("input", refreshTotals); }
    customFeeInput?.addEventListener("input", refreshTotals);
    customFeeInput?.addEventListener("change", refreshTotals);
    refreshTotals();
  }
  function cancelOrder(id) { const o = state.orders.find(x => x.id === id); if (!o) return; if (o.doughStockApplied && !o.doughStockRestored) { const used = (o.items || []).reduce((sum, item) => { const p = state.products.find(x => x.id === item.id || x.name === item.name); return sum + Math.max(0, Number(p?.doughBalls || 0)) * Math.max(0, Number(item.qty || 0)); }, 0); const before = Number(state.doughStock || 0); state.doughStock = before + used; state.doughStockMovements = [...(state.doughStockMovements || []), { id: uid(), date: new Date().toISOString(), type: "in", quantity: used, before, after: state.doughStock, orderId: o.id, reason: "Annulation de commande" }]; o.doughStockRestored = true; } o.status = t("inactive"); safeSave(() => { render(); toast(t("orderCanceled")); }, "orders", "doughStock", "doughStockMovements"); }
  function confirmModal(title, message, action) { openModal(title, `<p class="modal-message">${message}</p>`, async () => { action(); }, t("confirm")); }
  const RECEIPT_LOGO_URL = () => (state && state.settings && (state.settings.customization?.logo || state.settings.logo)) || STORE_LOGO_URL;
  async function receiptLogoSrc() {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 5000) : null;
    try {
      const res = await fetch(RECEIPT_LOGO_URL(), { cache: "force-cache", signal: controller ? controller.signal : undefined });
      if (res.ok) {
        const blob = await res.blob();
        return await new Promise(resolve => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => resolve(RECEIPT_LOGO_URL());
          reader.readAsDataURL(blob);
        });
      }
    } catch {}
    finally { if (timer) clearTimeout(timer); }
    return RECEIPT_LOGO_URL();
  }
  async function circularTicketLogoSrc(source) {
    let timer;
    try {
      const image = new Image();
      const loaded = new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error("logo load failed"));
        timer = setTimeout(() => reject(new Error("logo load timeout")), 5000);
      });
      image.src = source;
      await loaded;
      const size = 320;
      const mono = document.createElement("canvas");
      mono.width = mono.height = size;
      const mctx = mono.getContext("2d", { willReadFrequently: true });
      mctx.drawImage(image, 0, 0, size, size);
      const pixels = mctx.getImageData(0, 0, size, size), data = pixels.data;
      for (let i = 0; i < data.length; i += 4) {
        const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        const value = lum > 60 ? 0 : 255;
        data[i] = data[i + 1] = data[i + 2] = value;
      }
      mctx.putImageData(pixels, 0, 0);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(mono, 0, 0);
      ctx.restore();
      return canvas.toDataURL("image/png");
    } catch {
      return source;
    } finally { clearTimeout(timer); }
  }
  function ticketLogo(src) { return `<img id="ticket-logo" class="ticket-logo" src="${esc(src || RECEIPT_LOGO_URL())}" alt="DZ Legends Pizza">`; }
  function ticketFooterLogo(src) { return `<div class="ticket-logo-footer"><img id="ticket-footer-logo" class="ticket-logo-circle" src="${esc(src || RECEIPT_LOGO_URL())}" alt="DZ Legends Pizza"></div>`; }


  async function printOrder(o) {
    if (!o) return;
    let w = null;
    try {
      w = window.open("", "_blank", "width=420,height=650");
      if (!w) { fail(t("browserBlocks")); return; }
      const logoSrc = await receiptLogoSrc();
      const circularLogoSrc = await circularTicketLogoSrc(logoSrc);
    const items = o.items.map(function(i) { return "<tr><td class=\"name\">" + esc(i.name) + "</td><td class=\"qty\">" + i.qty + "</td><td class=\"price\">" + money(i.price) + "</td><td class=\"total\">" + money(i.price * i.qty) + "</td></tr>"; }).join("");
    const subtotal = o.items.reduce(function(a, i) { return a + Number(i.price) * Number(i.qty); }, 0);
    const deliveryFee = Number(o.deliveryFee || 0);
    const finalTotal = Number(o.total ?? subtotal + deliveryFee);
    const html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Ticket #' + esc(o.ticketNumber != null ? String(o.ticketNumber) : String(o.id).slice(0, 8)) + '</title>' +
      '<style>@page{size:80mm auto;margin:4mm}body{width:72mm;margin:0 auto;font-family:"Roboto Slab",Georgia,serif;color:#111;background:#fff;font-size:12px;line-height:1.35}' +
      'header{text-align:center;padding:10px 0 12px;border-bottom:2px solid #111}.ticket-logo{display:block;width:auto;height:auto;max-width:36mm;max-height:24mm;margin:0 auto 8px;object-fit:contain;border:0;border-radius:50%;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.brand-name{font-size:20px;font-weight:700;letter-spacing:.04em}.brand-sub{font-size:11px;color:#555}.info{padding:10px 0;border-bottom:1px dashed #999}.info div{display:flex;justify-content:space-between;gap:8px;margin:3px 0}' +
      '.label{color:#666}.value{font-weight:600;text-align:right}.customer{padding:10px 0;border-bottom:1px dashed #999}.customer h3{font-size:13px;margin:0 0 6px}' +
      '.table{width:100%;border-collapse:collapse;margin:10px 0}.table th,.table td{padding:5px 2px;border-bottom:1px dotted #bbb}.table th{font-size:11px;text-transform:uppercase}' +
      '.name{text-align:left}.qty,.price,.total{text-align:right;white-space:nowrap}.totals{padding:8px 0;border-top:2px solid #111}.totals div{display:flex;justify-content:space-between;margin:4px 0}' +
      '.totals .grand{font-size:16px;font-weight:700;border-top:1px solid #111;padding-top:6px}.footer{text-align:center;padding:12px 0 4px;font-size:11px;color:#555}' +
      '.barcode{margin:8px auto 0;width:100%;height:28px;background:repeating-linear-gradient(90deg,#111 0,#111 2px,#fff 2px,#fff 4px);opacity:.75}.ticket-logo-footer{display:flex;justify-content:center;margin:10px 0 2px;line-height:0;background:#fff}.ticket-logo-circle{display:block;width:52px;height:52px;max-width:52px;max-height:52px;border-radius:50%;object-fit:contain;border:0;background:#fff;box-shadow:none;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.no-print{margin-top:12px;text-align:center}' +
      '@media print{.no-print{display:none}body{width:72mm}.ticket-logo,.ticket-logo-circle{border-radius:50%!important;background:#fff!important;box-shadow:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}}@media (max-width:60mm){body{width:54mm;font-size:11px}.ticket-logo{max-width:28mm;max-height:20mm}.ticket-logo-circle{width:48px;height:48px;max-width:48px;max-height:48px}.brand-name{font-size:17px}}</style></head>' +
      '<body><header>' + ticketLogo(circularLogoSrc) + '<div class="brand-name">DZ LEGENDS PIZZA</div><div class="brand-sub">' + esc(state.settings.address || "Pizzeria") + '</div><div class="brand-sub">' + esc(state.settings.phone || "") + '</div></header>' +
      '<section class="info"><div><span class="label">' + t("orders") + '</span><span class="value">#' + esc(o.ticketNumber != null ? String(o.ticketNumber) : String(o.id).slice(0, 8).toUpperCase()) + '</span></div>' +
      '<div><span class="label">' + t("date") + '</span><span class="value">' + new Date(o.date).toLocaleString("fr-DZ") + '</span></div>' +
      '<div><span class="label">' + t("payment") + '</span><span class="value">' + esc(o.payment || t("cash")) + '</span></div></section>' +
      '<section class="customer"><h3>Client</h3><div class="info"><div><span class="label">Nom</span><span class="value">' + esc(o.customerName || "—") + '</span></div>' +
      '<div><span class="label">Téléphone</span><span class="value">' + esc(o.customerPhone || "—") + '</span></div>' +
      '<div><span class="label">Type</span><span class="value">' + esc(o.orderType || "Sur place") + '</span></div>' +
      '<div><span class="label">' + t("deliveryMethod") + '</span><span class="value">' + esc(o.deliveryMethod || o.orderType || t("pickupStore")) + '</span></div></div></section>' +
      '<table class="table"><thead><tr><th class="name">Article</th><th class="qty">Qté</th><th class="price">Prix</th><th class="total">Total</th></tr></thead><tbody>' + items + '</tbody></table>' +
      '<section class="totals"><div><span>' + t("subtotal") + '</span><span>' + money(subtotal) + '</span></div><div><span>' + t("deliveryFee") + '</span><span>' + money(deliveryFee) + '</span></div>' +
      '<div class="grand"><span>' + t("total") + '</span><span>' + money(finalTotal) + '</span></div></section>' +
      '<div class="barcode"></div><footer><p>Merci pour votre visite chez DZ Legends Pizza.</p><p>À bientôt !</p></footer>' + ticketFooterLogo(circularLogoSrc) +
      '<div class="no-print"><button onclick="window.print()">Imprimer</button></div>' +
      '<script>(function(){var a=document.getElementById("ticket-logo"),b=document.getElementById("ticket-footer-logo"),printed=false;function ready(i){return !i||(i.complete&&i.naturalWidth>0)}function go(){if(printed)return;printed=true;window.print()}function check(){if(ready(a)&&ready(b))go()}[a,b].forEach(function(i){if(!i)return;i.addEventListener("load",check,{once:true});i.addEventListener("error",function(){i.style.visibility="hidden";check()},{once:true})});check();setTimeout(go,4000)})();<\/script></body></html>';
    w.document.write(html);
    w.document.close();
    } catch (err) {
      console.error('printOrder failed:', err);
      try { if (w && !w.closed) w.close(); } catch {}
      fail("Impression impossible.");
    }
  }
  function exportData() { const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `dz-legends-sauvegarde-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast(t("backupExported")); }
  function importData(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const incoming = JSON.parse(reader.result); if (!incoming.products || !incoming.orders || !incoming.categories) throw new Error(); confirmModal(t("confirmImport"), t("replaceCurrent"), () => { state = migrate(incoming); safeSave(() => { layout(); toast(t("imported")); }, "products", "categories", "orders", "expenses", "employees", "settings"); }); } catch { fail(t("invalidBackupFile")); } }; reader.readAsText(file); e.target.value = ""; }
  function exportReport() { const rows = [["Date", "Articles", "Frais de livraison", "Ventes", "Coût", "Bénéfice produits", "État"], ...state.orders.map(o => [new Date(o.date).toLocaleDateString(language === "ar" ? "ar-DZ" : "fr-DZ"), o.items.length, o.deliveryFee || 0, o.total, (o.items || []).reduce((a, i) => a + (Number(i.cost) || 0) * (Number(i.qty) || 0), 0), isCancelledOrder(o) ? 0 : orderProductProfit(o), o.status])]; const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n"), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" })); a.download = `rapport-dz-legends-${today()}.csv`; a.click(); }
  function modalShell(title, body, submitLabel = t("save")) { return `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>${title}</h2><button class="icon-btn" type="button" data-close-modal>×</button></div><form id="modal-form"><div class="modal-body">${body}</div><div class="modal-actions"><button class="btn" type="button" data-close-modal>${t("cancel")}</button><button class="btn primary" type="submit">${submitLabel}</button></div></form></section></div>`; }
  function openModal(title, body, onSubmit, submitLabel = t("save")) { closeModal(); document.body.insertAdjacentHTML("beforeend", modalShell(title, body, submitLabel)); modal = document.getElementById("modal-backdrop"); const backdrop = modal; backdrop.querySelectorAll("[data-close-modal]").forEach(b => b.onclick = closeModal); backdrop.onclick = e => { if (e.target === backdrop) closeModal(); }; const form = backdrop.querySelector("#modal-form"), image = form.querySelector("[name=image]"); if (image) image.onchange = async () => { const data = await readImage(image), preview = form.querySelector("#image-preview"); if (data === false) { preview.textContent = t("invalidImage"); return; } if (data) preview.innerHTML = `<img src="${data}" alt="${t("imagePreview")}">`; }; form.onsubmit = async e => { e.preventDefault(); const result = await onSubmit(new FormData(form), form); if (result !== false) closeModal(); }; setTimeout(() => backdrop.querySelector("input,select,textarea")?.focus(), 20); }
  function closeModal() { document.getElementById("modal-backdrop")?.remove(); modal = null; }
  function formError(form, message) { let e = form.querySelector(".form-error"); if (!e) { e = document.createElement("div"); e.className = "form-error"; form.prepend(e); } e.textContent = message; return false; }
  function imageField(current = "") { return `<div class="field"><label>${t("logo")} <span class="muted">PNG, JPG, JPEG ou WebP — 5 Mo maximum</span></label><input name="image" type="file" accept="image/png,image/jpeg,image/webp"><div class="image-preview" id="image-preview">${current ? `<img src="${current}" alt="${t("imagePreview")}">` : t("imagePreview")}</div><label class="check"><input name="removeImage" type="checkbox"> ${t("removeImage")}</label></div>`; }
  function readImage(input) { return new Promise(resolve => { const file = input?.files?.[0]; if (!file) return resolve(null); if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) return resolve(false); const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(file); }); }
  function productModal(product = null) {
    const p = product || { name: "", category: state.categories[0]?.name || "", price: "", cost: "", description: "", available: true, image: "" };
    openModal(product ? t("editProduct") : t("newProduct"), `<div class="form-row"><div class="field"><label>${t("name")} *</label><input name="name" required maxlength="80" value="${esc(p.name)}"></div><div class="field"><label>${t("category")} *</label><select name="category" required>${state.categories.map(c => `<option ${c.name === p.category ? "selected" : ""}>${esc(c.name)}</option>`).join("")}<option value="${t("noCategory")}" ${!p.category ? "selected" : ""}>${t("noCategory")}</option></select></div></div><div class="form-row"><div class="field"><label>${t("price")} (DA) *</label><input name="price" type="number" min="0" step="1" required value="${p.price}"></div><div class="field"><label>${t("cost")} (DA)</label><input name="cost" type="number" min="0" step="1" value="${p.cost || 0}"></div></div><div class="field"><label>Nombre de boules de pâte utilisées par cette pizza</label><input name="doughBalls" type="number" min="0" step="1" value="${Number(p.doughBalls || 0)}"><small class="muted">Vous choisissez librement la quantité (0, 1, 2, 100, 200…).</small></div><div class="field"><label>${t("unitProfit")} (DA)</label><input id="unit-profit-preview" type="text" readonly value="${money(unitProfit(p.price, p.cost || 0))}"><small class="muted">${t("price")} − ${t("cost")}</small></div><div class="field"><label>${t("description")}</label><textarea name="description" rows="3" maxlength="300">${esc(p.description)}</textarea></div><label class="check"><input name="available" type="checkbox" ${p.available !== false ? "checked" : ""}> ${t("available")}</label>${imageField(p.image)}`, async (fd, form) => { const name = String(fd.get("name") || "").trim(), price = Number(fd.get("price")), cost = Number(fd.get("cost") || 0); if (!name) return formError(form, t("required")); if (!Number.isFinite(price) || price < 0) return formError(form, t("invalid")); if (!Number.isFinite(cost) || cost < 0) return formError(form, t("invalid")); const image = await readImage(form.querySelector("[name=image]")); if (image === false) return formError(form, t("invalidImage")); const item = { ...p, id: p.id || uid(), name, category: String(fd.get("category")), price, cost, description: String(fd.get("description") || "").trim(), available: fd.get("available") === "on", doughBalls: Math.max(0, Math.floor(Number(fd.get("doughBalls") || 0))), image: fd.get("removeImage") === "on" ? "" : image || p.image || "" }; if (!p.id) state.products.push(item); else Object.assign(state.products.find(x => x.id === p.id), item); safeSave(() => { render(); toast(p.id ? t("productModified") : t("productAdded")); }, "products"); });
    const form = document.getElementById("modal-form");
    const priceInput = form?.querySelector("[name=price]");
    const costInput = form?.querySelector("[name=cost]");
    const preview = form?.querySelector("#unit-profit-preview");
    const updatePreview = () => {
      if (!preview) return;
      const price = Number(priceInput?.value), cost = Number(costInput?.value);
      const ready = priceInput?.value !== "" && costInput?.value !== "" && Number.isFinite(price) && Number.isFinite(cost);
      preview.value = ready ? money(unitProfit(price, cost)) : "—";
    };
    [priceInput, costInput].forEach(input => { if (!input) return; input.addEventListener("input", updatePreview); input.addEventListener("change", updatePreview); });
    updatePreview();
  }
  function categoryModal(category = null) { const c = category || { name: "", image: "" }; openModal(category ? t("editCategory") : t("newCategory"), `<div class="field"><label>${t("name")} *</label><input name="name" required maxlength="60" value="${esc(c.name)}"></div>${imageField(c.image)}`, async (fd, form) => { const name = String(fd.get("name") || "").trim(); if (!name) return formError(form, t("required")); if (state.categories.some(x => x.name.toLowerCase() === name.toLowerCase() && x.id !== c.id)) return formError(form, t("identifierExists")); const image = await readImage(form.querySelector("[name=image]")); if (image === false) return formError(form, t("invalidImage")); const item = { ...c, id: c.id || uid(), name, image: fd.get("removeImage") === "on" ? "" : image || c.image || "" }; if (!c.id) state.categories.push(item); else Object.assign(state.categories.find(x => x.id === c.id), item); safeSave(() => { render(); toast(t("categorySaved")); }, "categories"); }); }
  function expenseModal(expense = null) { const x = expense || { label: "", amount: "", date: today() }; openModal(expense ? t("editExpense") : t("newExpense"), `<div class="form-row"><div class="field"><label>${t("label")} *</label><input name="label" required value="${esc(x.label)}"></div><div class="field"><label>${t("amount")} (DA) *</label><input name="amount" required type="number" min="0" step="1" value="${x.amount}"></div></div><div class="field"><label>${t("date")}</label><input name="date" type="date" value="${x.date?.slice(0, 10) || today()}"></div>`, async (fd, form) => { const amount = Number(fd.get("amount")); if (!String(fd.get("label") || "").trim() || !Number.isFinite(amount) || amount < 0) return formError(form, t("invalid")); const item = { ...x, id: x.id || uid(), label: String(fd.get("label")).trim(), amount, date: new Date(`${fd.get("date")}T12:00:00`).toISOString() }; if (!x.id) state.expenses.push(item); else Object.assign(state.expenses.find(e => e.id === x.id), item); safeSave(() => { render(); toast(t("expenseSaved")); }, "expenses"); }); }

  function paymentModal(payment = null) {
    const pmt = payment || { employeeName: "", workDate: today(), workHours: 0, workMinutes: 0, amount: "", paymentDate: today(), note: "" };
    openModal(payment ? t("editPayment") : t("addPayment"), `<div class="form-row"><div class="field"><label>${t("employeeName")} *</label><input name="employeeName" required value="${esc(pmt.employeeName)}"></div><div class="field"><label>${t("amountPaid")} (DA) *</label><input name="amount" type="number" min="0" step="1" required value="${pmt.amount}"></div></div><div class="form-row"><div class="field"><label>${t("workDate")}</label><input name="workDate" type="date" required value="${String(pmt.workDate||today()).slice(0,10)}"></div><div class="field"><label>${t("paymentDate")}</label><input name="paymentDate" type="date" required value="${String(pmt.paymentDate||today()).slice(0,10)}"></div></div><div class="form-row"><div class="field"><label>${t("workHours")}</label><input name="workHours" type="number" min="0" step="1" value="${Number(pmt.workHours||0)}"></div><div class="field"><label>${t("workMinutes")}</label><input name="workMinutes" type="number" min="0" max="59" step="1" value="${Number(pmt.workMinutes||0)}"></div></div><div class="field"><label>${t("note")}</label><input name="note" maxlength="200" value="${esc(pmt.note||"")}"></div>`, async (fd, form) => {
      const employeeName = String(fd.get("employeeName") || "").trim();
      const amount = Number(fd.get("amount"));
      const workHours = Number(fd.get("workHours") || 0);
      const workMinutes = Number(fd.get("workMinutes") || 0);
      if (!employeeName) return formError(form, t("required"));
      if (!Number.isFinite(amount) || amount < 0) return formError(form, t("invalid"));
      if (!Number.isFinite(workHours) || workHours < 0 || !Number.isFinite(workMinutes) || workMinutes < 0 || workMinutes > 59) return formError(form, t("invalid"));
      const item = { ...pmt, id: pmt.id || uid(), employeeName, amount, workDate: String(fd.get("workDate") || today()).slice(0,10), paymentDate: String(fd.get("paymentDate") || today()).slice(0,10), workHours, workMinutes, note: String(fd.get("note") || "").trim() };
      if (!pmt.id) state.employeePayments.push(item); else Object.assign((state.employeePayments||[]).find(x => x.id === pmt.id) || {}, item);
      safeSave(() => { render(); toast(t("paymentSaved")); }, "employeePayments");
    });
  }

  function applyCustomization() {
    const c = (state.settings && state.settings.customization) || defaultCustomization();
    const colors = c.colors || defaultCustomization().colors;
    const root = document.documentElement.style;
    const map = { primary:"--gold", bg:"--bg", panel:"--panel", text:"--text", muted:"--muted", line:"--line", nav:"#171c1d" };
    if (colors.primary) { root.setProperty("--gold", colors.primary); }
    if (colors.bg) root.setProperty("--bg", colors.bg);
    if (colors.panel) root.setProperty("--panel", colors.panel);
    if (colors.text) root.setProperty("--text", colors.text);
    if (colors.muted) root.setProperty("--muted", colors.muted);
    if (colors.line) root.setProperty("--line", colors.line);
    if (colors.nav) { root.setProperty("--nav-bg", colors.nav); }
    document.body.style.fontFamily = c.fontFamily || "";
    if (c.backgroundImage) {
      document.body.style.backgroundImage = `url("${c.backgroundImage}")`;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundAttachment = "fixed";
    } else {
      document.body.style.backgroundImage = ""; document.body.style.backgroundSize = ""; document.body.style.backgroundPosition = ""; document.body.style.backgroundAttachment = "";
    }
    const logo = c.logo || state.settings.logo || ((state && state.settings && (state.settings.customization?.logo || state.settings.logo)) || STORE_LOGO_URL);
    const fav = c.favicon || state.settings.favicon64 || state.settings.logo || "";
    if (fav) setFavicon(fav);
    // apply logo in sidebar/receipt source
    state.settings._effectiveLogo = logo;
  }

  function labelForPage(key, fallback) {
    const labels = (state.settings && state.settings.customization && state.settings.customization.labels) || {};
    return labels[key] || fallback;
  }


  function selectedResetCategories() {
    return [...document.querySelectorAll(".reset-cat:checked")].map(x => x.value);
  }
  function resetScopePayload() {
    const scope = document.getElementById("reset-scope")?.value || "today";
    return {
      scope,
      today: document.getElementById("reset-today")?.value || today(),
      dateFrom: document.getElementById("reset-from")?.value || "",
      dateTo: document.getElementById("reset-to")?.value || "",
      month: document.getElementById("reset-month")?.value || ""
    };
  }
  function inScopeLocal(dateValue, payload) {
    const d = String(dateValue || "").slice(0,10);
    if (!d) return false;
    if (payload.scope === "today") return d === String(payload.today||"").slice(0,10);
    if (payload.scope === "month") { const m = String(payload.month||"").slice(0,7); return !!m && d.slice(0,7) === m; }
    if (payload.scope === "range") { const from = String(payload.dateFrom||"").slice(0,10); const to = String(payload.dateTo||"").slice(0,10); return !!from && !!to && d >= from && d <= to; }
    if (payload.scope === "all") return true;
    return false;
  }
  function resetPreview() {
    const payload = resetScopePayload();
    const cats = selectedResetCategories();
    const lines = [];
    const push = (label, before, del, after, note) => lines.push('<li><strong>' + esc(label) + '</strong> : ' + del + ' supprimé(s) / ' + before + ' (reste ' + after + ')' + (note ? ' <span class="muted">(' + esc(note) + ')</span>' : '') + '</li>');
    if (cats.includes("orders")) { const before=(state.orders||[]).length; const del=(state.orders||[]).filter(o=>inScopeLocal(o.date,payload)).length; push("Commandes / ventes / bénéfices liés", before, del, before-del); }
    if (cats.includes("expenses")) { const before=(state.expenses||[]).length; const del=(state.expenses||[]).filter(o=>inScopeLocal(o.date,payload)).length; push("Dépenses", before, del, before-del); }
    if (cats.includes("employeePayments")) { const before=(state.employeePayments||[]).length; const del=(state.employeePayments||[]).filter(o=>inScopeLocal(o.paymentDate||o.workDate||o.date,payload)).length; push("Paiements employés", before, del, before-del); }
    if (cats.includes("stock")) { const before=Array.isArray(state.stock)?state.stock.length:0; const del = payload.scope==="all"?before:0; push("Stock (quantités)", before, del, before-del, payload.scope==="all"?"remise à zéro complète":"conservé hors réinitialisation complète"); }
    if (cats.includes("stockMovements")) { const before=Array.isArray(state.stockMovements)?state.stockMovements.length:0; const del=(state.stockMovements||[]).filter(o=>inScopeLocal(o.date||o.createdAt||(o.at?String(o.at).slice(0,10):""),payload)).length; push("Mouvements de stock", before, del, before-del); }
    if (cats.includes("categories")) { const before=(state.categories||[]).length; push("Categories", before, before, 0); }
    if (cats.includes("products")) { const before=(state.products||[]).length; push("Articles / Produits", before, before, 0); }
    const scopeLabel = payload.scope==="today" ? "Aujourd'hui ("+esc(payload.today)+")" : payload.scope==="range" ? ("Plage "+esc(payload.dateFrom)+" → "+esc(payload.dateTo)) : payload.scope==="month" ? ("Mois "+esc(payload.month)) : "Tout l'historique";
    const warns = [];
    if (!cats.length) warns.push("Aucune catégorie sélectionnée.");
    if (payload.scope==="all") warns.push("Réinitialisation complète : action très sensible, Super Administrateur uniquement.");
    if (cats.includes("stock") && payload.scope!=="all") warns.push("Les quantités de stock ne sont pas supprimées sur une période (sélection ignorée sauf remise à zéro complète).");
    warns.push("Produits, catégories, comptes, identifiants, permissions et paramètres ne sont supprimés que si vous cochez explicitement les cases correspondantes.");
    const html = '<div><div><strong>Périmètre :</strong> '+scopeLabel+'</div>'
      + '<div style="margin-top:8px"><strong>Catégories :</strong> '+(cats.length?esc(cats.join(", ")):"aucune")+'</div>'
      + (warns.length?'<div style="margin-top:8px;color:#8a4b00">'+warns.map(w=>'<div>• '+esc(w)+'</div>').join('')+'</div>':'')
      + '<ul style="margin-top:10px;padding-left:18px">'+(lines.join("") || '<li class="muted">Aucune donnée ciblée.</li>')+'</ul></div>';
    const box = document.getElementById("reset-summary-body");
    if (box) box.innerHTML = html;
    return { payload, cats, html, linesCount: lines.length };
  }
  async function downloadBackup() {
    const backup = {
      type: "dz-legends-pizza-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      exportedBy: currentUser ? { id: currentUser.id, name: currentUser.name, role: currentUser.role } : null,
      data: JSON.parse(JSON.stringify(state))
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    a.href = URL.createObjectURL(blob);
    a.download = "dz-legends-pizza-backup-" + stamp + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    // basic verification: blob created with expected size
    if (!blob.size || blob.size < 20) throw new Error("La sauvegarde n'a pas pu être créée.");
    return { ok: true, size: blob.size, name: a.download };
  }
  async function restoreBackupFile(file) {
    const text = await file.text();
    let parsed;
    try { parsed = JSON.parse(text); } catch { throw new Error("Fichier de sauvegarde invalide."); }
    const data = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
    if (!data || typeof data !== "object") throw new Error("Sauvegarde invalide.");
    if (!Array.isArray(data.products) || !Array.isArray(data.categories) || !Array.isArray(data.orders) || !Array.isArray(data.expenses) || !Array.isArray(data.employees) || !data.settings) {
      throw new Error("Sauvegarde incomplète ou incompatible.");
    }
    return data;
  }
  function bindDataManagement() {
    const panel = document.getElementById("data-management-panel");
    if (!panel) return;
    const canManage = isAdmin();
    if (!canManage) { panel.style.display = "none"; return; }
    const isSuper = isSuperAdmin();
    document.getElementById("export-backup")?.addEventListener("click", async () => {
      try { const r = await downloadBackup(); toast("Sauvegarde exportée."); }
      catch (e) { fail(e.message || "Échec de la sauvegarde."); }
    });
    document.getElementById("import-backup")?.addEventListener("click", () => {
      if (!isSuper) return fail("Seul le Super Administrateur peut restaurer une sauvegarde complète.");
      const input = document.createElement("input");
      input.type = "file"; input.accept = "application/json";
      input.onchange = async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        let data;
        try { data = await restoreBackupFile(file); } catch (e) { return fail(e.message); }
        confirmModal("Restaurer une sauvegarde", "La sauvegarde sélectionnée remplacera les données métier actuelles (commandes, dépenses, paiements, paramètres liés). Les comptes/permissions existants seront conservés si présents dans la sauvegarde. Continuer ?", async () => {
          // Preserve current session-critical fields by keeping structure but restore data as-is (validated by server on save)
          const safe = migrate(data);
          // never allow missing critical identity arrays
          if (!Array.isArray(safe.employees) || !safe.employees.length) return fail("Sauvegarde invalide: comptes manquants.");
          state = safe;
          dirtySections = new Set(["products","categories","orders","expenses","employees","settings","employeePayments","stock","stockMovements"]);
          safeSave(async () => { await refreshFromServer(false).catch(()=>{}); render(); toast("Sauvegarde restaurée."); }, "products","categories","orders","expenses","employees","settings","employeePayments");
        }, "Restaurer");
      };
      input.click();
    });

    document.getElementById("open-reset-center")?.addEventListener("click", () => { document.getElementById("run-reset")?.click(); });
    document.getElementById("preview-reset")?.addEventListener("click", () => { resetPreview(); });
    document.getElementById("run-reset")?.addEventListener("click", async () => {
      const preview = resetPreview();
      const { payload, cats } = preview;
      if (!cats.length) return fail("Sélectionnez au moins une catégorie.");
      if (payload.scope === "range" && (!payload.dateFrom || !payload.dateTo)) return fail("Sélectionnez une plage de dates valide.");
      if (payload.scope === "month" && !payload.month) return fail("Sélectionnez un mois.");
      if (payload.scope === "all" && !isSuper) return fail("Seul le Super Administrateur peut effectuer une réinitialisation complète.");
      // block stock-only weirdness: stock without all is ignored
      const effectiveCats = cats.filter(c => !(c === "stock" && payload.scope !== "all"));
      if (!effectiveCats.length) return fail("Aucune donnée supprimable pour ce périmètre.");
      // final confirmation with DELETE
      const summaryBox = document.getElementById("reset-summary-body")?.innerHTML || "";
      const title = payload.scope === "all" ? "Confirmation finale - Réinitialisation complète" : "Confirmation de suppression";
      openModal(title,
        '<div class="alert" style="margin-bottom:12px;padding:12px;border-radius:12px;background:#fff3f3;border:1px solid #f2caca;color:#8a1f1f"><strong>Action irréversible.</strong> Vérifiez le résumé avant de continuer.</div>' +
        '<div style="max-height:220px;overflow:auto;padding:10px;border:1px solid #eee;border-radius:10px;margin-bottom:12px">' + summaryBox + '</div>' +
        '<div class="field"><label>Tapez DELETE pour confirmer</label><input name="confirmText" placeholder="DELETE" autocomplete="off" required></div>' +
        (payload.scope === "all" ? '<div class="field"><label>Confirmation finale (tapez RESET COMPLET)</label><input name="confirmAll" placeholder="RESET COMPLET" autocomplete="off" required></div>' : '') +
        '<p class="muted">Aucune suppression automatique. Les produits, catégories, comptes, identifiants, permissions et paramètres seront conservés.</p>',
        async (fd, form) => {
          const confirmText = String(fd.get("confirmText") || "").trim();
          if (confirmText !== "DELETE") return formError(form, "Vous devez taper DELETE exactement.");
          if (payload.scope === "all") {
            const confirmAll = String(fd.get("confirmAll") || "").trim().toUpperCase();
            if (confirmAll !== "RESET COMPLET") return formError(form, "Tapez RESET COMPLET pour confirmer la réinitialisation complète.");
          }
          // require backup acknowledgement by exporting? no - offer but not force impossible; we already have button. We'll require checkbox.
          try {
            const res = await fetch(API_BASE + "/api/reset-data", {
              method: "POST",
              headers: { "Content-Type": "application/json", ...authHeaders() },
              body: JSON.stringify({ ...payload, categories: effectiveCats, confirmText })
            });
            const out = await res.json().catch(() => ({}));
            if (res.status === 401) {
              throw new Error(out.error || "Requête non autorisée (401).");
            }
            if (res.status === 403) throw new Error(out.error || "Action non autorisée.");
            if (!res.ok || out.ok === false) throw new Error(out.error || "Échec de la réinitialisation.");
            await refreshFromServer(true);
            render();
            const summary = out.summary || {};
            const lines = Object.entries(summary).filter(([k]) => k !== "settingsAudit").map(([k,v]) => k + ": " + (v.deleted ?? 0) + " supprimé(s)").join(" | ");
            toast("Réinitialisation terminée. " + (lines || ""));
          } catch (e) {
            fail(e.message || "Échec de la réinitialisation.");
          }
        },
        "Confirmer la suppression"
      );
    });
  }
  function bindSuperAdmin() {
    if (!isSuperAdmin() || page !== "settings") return;
    const bgInput = document.getElementById("custom-bg");
    const favInput = document.getElementById("custom-favicon");
    const logoInput = document.getElementById("custom-logo");
    const fontSelect = document.getElementById("custom-font");
    if (fontSelect) fontSelect.value = state.settings.customization?.fontFamily || "";
    bgInput?.addEventListener("change", async e => {
      const file = e.target.files?.[0]; if (!file) return;
      const data = await readFileAsDataURL(file, 6 * 1024 * 1024);
      if (data === false) return fail(t("invalidImage"));
      state.settings.customization.backgroundImage = data; applyCustomization(); safeSave(() => { render(); toast(t("saved")); }, "settings");
    });
    document.getElementById("reset-bg")?.addEventListener("click", () => { state.settings.customization.backgroundImage = ""; applyCustomization(); safeSave(() => { render(); toast(t("saved")); }, "settings"); });
    favInput?.addEventListener("change", async e => {
      const file = e.target.files?.[0]; if (!file) return;
      const data = await readFileAsDataURL(file, 2 * 1024 * 1024);
      if (data === false) return fail(t("invalidImage"));
      state.settings.customization.favicon = data; applyCustomization(); safeSave(() => { render(); toast(t("saved")); }, "settings");
    });
    logoInput?.addEventListener("change", async e => {
      const file = e.target.files?.[0]; if (!file) return;
      const data = await readFileAsDataURL(file, 5 * 1024 * 1024);
      if (data === false) return fail(t("invalidImage"));
      state.settings.customization.logo = data; state.settings.logo = data; applyCustomization(); safeSave(() => { render(); toast(t("saved")); }, "settings");
    });
    fontSelect?.addEventListener("change", () => { state.settings.customization.fontFamily = fontSelect.value; applyCustomization(); safeSave(() => { toast(t("saved")); }, "settings"); });
    document.getElementById("save-labels")?.addEventListener("click", () => {
      document.querySelectorAll("[data-label-key]").forEach(input => { const k = input.dataset.labelKey; const v = String(input.value || "").trim(); if (v) state.settings.customization.labels[k] = v; else delete state.settings.customization.labels[k]; });
      safeSave(() => { layout(); toast(t("saved")); }, "settings");
    });
    document.getElementById("reset-labels")?.addEventListener("click", () => { state.settings.customization.labels = {}; safeSave(() => { layout(); toast(t("saved")); }, "settings"); });
    setupColorPicker();
    document.getElementById("reset-colors")?.addEventListener("click", () => { state.settings.customization.colors = defaultCustomization().colors; applyCustomization(); safeSave(() => { render(); toast(t("saved")); }, "settings"); });
    bindPermissionsEditor();
  }

  async function readFileAsDataURL(file, maxBytes) {
    if (!file) return null;
    if (file.size > maxBytes) return false;
    return await new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => resolve(false); reader.readAsDataURL(file); });
  }

  function setupColorPicker() {
    const wheel = document.getElementById("color-wheel");
    const square = document.getElementById("color-square");
    if (!wheel || !square) return;
    const wctx = wheel.getContext("2d");
    const sctx = square.getContext("2d");
    let hue = 45, sat = 0.8, val = 0.85;
    function hsvToHex(h,s,v){
      const f=(n,k=(n+h/60)%6)=>v-v*s*Math.max(Math.min(k,4-k,1),0);
      const to=n=>Math.round(n*255).toString(16).padStart(2,"0");
      return "#" + to(f(5)) + to(f(3)) + to(f(1));
    }
    function drawWheel(){
      const r=wheel.width/2, cx=r, cy=r;
      const img=wctx.createImageData(wheel.width,wheel.height);
      for(let y=0;y<wheel.height;y++) for(let x=0;x<wheel.width;x++){
        const dx=x-cx, dy=y-cy, d=Math.sqrt(dx*dx+dy*dy);
        const i=(y*wheel.width+x)*4;
        if(d>r-2 || d<r-22){ img.data[i+3]=0; continue; }
        let ang=Math.atan2(dy,dx)*180/Math.PI; if(ang<0) ang+=360;
        const hex=hsvToHex(ang,1,1); const rr=parseInt(hex.slice(1,3),16), gg=parseInt(hex.slice(3,5),16), bb=parseInt(hex.slice(5,7),16);
        img.data[i]=rr; img.data[i+1]=gg; img.data[i+2]=bb; img.data[i+3]=255;
      }
      wctx.putImageData(img,0,0);
      const a=hue*Math.PI/180, rr=wheel.width/2-12;
      wctx.beginPath(); wctx.arc(wheel.width/2+Math.cos(a)*rr, wheel.height/2+Math.sin(a)*rr, 7, 0, Math.PI*2); wctx.strokeStyle="#fff"; wctx.lineWidth=3; wctx.stroke();
    }
    function drawSquare2(){
      const size=square.width;
      for(let y=0;y<size;y++){
        const vV=1-y/size;
        const grad=sctx.createLinearGradient(0,0,size,0);
        grad.addColorStop(0,hsvToHex(hue,0,vV));
        grad.addColorStop(1,hsvToHex(hue,1,vV));
        sctx.fillStyle=grad; sctx.fillRect(0,y,size,1);
      }
      sctx.beginPath(); sctx.arc(sat*size,(1-val)*size,7,0,Math.PI*2); sctx.strokeStyle="#fff"; sctx.lineWidth=3; sctx.stroke(); sctx.strokeStyle="#0006"; sctx.stroke();
    }
    function updatePreview(){
      const hex=hsvToHex(hue,sat,val);
      const preview=document.getElementById("color-preview");
      const hexInput=document.getElementById("color-hex");
      if(preview) preview.style.background=hex;
      if(hexInput && document.activeElement !== hexInput) hexInput.value=hex;
      drawWheel(); drawSquare2();
    }
    function pickWheel(e){
      const rect=wheel.getBoundingClientRect(); const x=(e.touches?e.touches[0].clientX:e.clientX)-rect.left-wheel.width/2; const y=(e.touches?e.touches[0].clientY:e.clientY)-rect.top-wheel.height/2;
      const d=Math.sqrt(x*x+y*y), r=wheel.width/2; if(d<r-26 || d>r) return;
      let ang=Math.atan2(y,x)*180/Math.PI; if(ang<0) ang+=360; hue=ang; updatePreview();
    }
    function pickSquare(e){
      const rect=square.getBoundingClientRect(); const x=Math.min(square.width,Math.max(0,(e.touches?e.touches[0].clientX:e.clientX)-rect.left)); const y=Math.min(square.height,Math.max(0,(e.touches?e.touches[0].clientY:e.clientY)-rect.top));
      sat=x/square.width; val=1-y/square.height; updatePreview();
    }
    let dragWheel=false, dragSquare=false;
    wheel.addEventListener("mousedown",e=>{dragWheel=true; pickWheel(e);});
    wheel.addEventListener("mousemove",e=>{if(dragWheel) pickWheel(e);});
    window.addEventListener("mouseup",()=>{dragWheel=false; dragSquare=false;});
    wheel.addEventListener("touchstart",e=>{dragWheel=true; pickWheel(e);},{passive:true});
    wheel.addEventListener("touchmove",e=>{if(dragWheel) pickWheel(e);},{passive:true});
    square.addEventListener("mousedown",e=>{dragSquare=true; pickSquare(e);});
    square.addEventListener("mousemove",e=>{if(dragSquare) pickSquare(e);});
    square.addEventListener("touchstart",e=>{dragSquare=true; pickSquare(e);},{passive:true});
    square.addEventListener("touchmove",e=>{if(dragSquare) pickSquare(e);},{passive:true});
    document.getElementById("color-hex")?.addEventListener("input", e=>{ const v=String(e.target.value||"").trim(); if(/^#[0-9a-fA-F]{6}$/.test(v)){ document.getElementById("color-preview").style.background=v; } });
    document.getElementById("apply-color")?.addEventListener("click", () => {
      const target=document.getElementById("color-target")?.value || "primary";
      const hex=String(document.getElementById("color-hex")?.value||"").trim();
      if(!/^#[0-9a-fA-F]{6}$/.test(hex)) return fail(t("invalid"));
      state.settings.customization.colors[target]=hex;
      applyCustomization();
      safeSave(()=>{ toast(t("saved")); }, "settings");
    });
    updatePreview();
  }

  function bindPermissionsEditor() {
    const grid = document.getElementById("perm-grid");
    if (!grid) return;
    const roles = [t("employeeRole"), t("manager"), ADMIN_ROLE];
    const actions = [["view",t("view")],["add",t("add")],["edit",t("edit")],["delete",t("deleteAction")],["completeSales",t("completeSales")],["cancelOrders",t("cancelOrders")],["financial",t("financial")]];
    const cfg = state.settings.customization.buttonPermissions || {};
    grid.innerHTML = roles.map(role => {
      const rcfg = cfg[role] || {};
      return `<div class="perm-role"><strong>${esc(role)}</strong>${actions.map(([k,label])=>`<label class="check inline"><input type="checkbox" data-perm-role="${esc(role)}" data-perm-key="${k}" ${rcfg[k]===false?"":"checked"}> ${esc(label)}</label>`).join("")}</div>`;
    }).join("");
    document.getElementById("save-perms")?.addEventListener("click", () => {
      const next = {};
      grid.querySelectorAll("[data-perm-role]").forEach(input => {
        const role=input.dataset.permRole; const key=input.dataset.permKey;
        next[role] = next[role] || {}; next[role][key] = input.checked;
      });
      state.settings.customization.buttonPermissions = next;
      safeSave(()=>{ toast(t("saved")); }, "settings");
    });
  }
  function employeeModal(employee = null) { const e = employee || { name: "", username: "", passwordHash: "", passwordSalt: "", role: t("employeeRole"), active: true, permissions: ["dashboard", "pos", "orders"], actions: { view: true, completeSales: true } }; const roleOptions = [SUPER_ADMIN_ROLE, ADMIN_ROLE, t("manager"), t("employeeRole")].filter((v,i,a)=>a.indexOf(v)===i).filter(r => isSuperAdmin() || r !== SUPER_ADMIN_ROLE); openModal(employee ? t("editEmployee") : t("newEmployee"), `<div class="form-row"><div class="field"><label>${t("name")} *</label><input name="name" required value="${esc(e.name)}"></div><div class="field"><label>${t("role")}</label><select name="role">${roleOptions.map(r=>`<option ${e.role===r?"selected":""}>${esc(r)}</option>`).join("")}</select></div></div><div class="form-row"><div class="field"><label>${t("identifierField")} *</label><input name="username" autocomplete="off" required value="${esc(e.username)}"></div><div class="field"><label>${employee ? t("password") + " (" + t("save") + ")" : t("password") + " *"}</label><input name="password" type="password" autocomplete="new-password" ${employee ? "" : "required minlength=8"}></div></div><label class="check"><input name="active" type="checkbox" ${e.active !== false ? "checked" : ""}> ${t("accountActive")}</label><fieldset><legend>${t("sectionsAccess")}</legend>${pages.map(p => `<label class="check inline"><input name="permission" value="${p}" type="checkbox" ${(e.permissions || []).includes(p) ? "checked" : ""}> ${labels()[p]}</label>`).join("")}</fieldset><fieldset><legend>${t("actionsAllowed")}</legend>${[["view",t("view")],["add",t("add")],["edit",t("edit")],["delete",t("deleteAction")],["completeSales",t("completeSales")],["cancelOrders",t("cancelOrders")],["financial",t("financial")]].map(([key, text]) => `<label class="check inline"><input name="action" value="${key}" type="checkbox" ${(e.actions || {})[key] ? "checked" : ""}> ${text}</label>`).join("")}</fieldset>`, async (fd, form) => { const name = String(fd.get("name") || "").trim(), username = String(fd.get("username") || "").trim(); if (!name || username.length < 3) return formError(form, t("usernameLength")); if (state.employees.some(x => x.username?.toLowerCase() === username.toLowerCase() && x.id !== e.id)) return formError(form, t("identifierExists")); const password = String(fd.get("password") || ""); if (!e.id && password.length < 8) return formError(form, t("passwordLength")); const item = { ...e, id: e.id || uid(), name, role: String(fd.get("role")), username, active: fd.get("active") === "on", permissions: fd.getAll("permission"), actions: Object.fromEntries(fd.getAll("action").map(x => [x, true])) }; if (password) { const hashed = await hashPassword(password); item.passwordHash = hashed.hash; item.passwordSalt = hashed.salt; delete item.password; } if (item.role === ADMIN_ROLE || item.role === SUPER_ADMIN_ROLE) { item.permissions = pages.slice(); item.actions = { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }; } if (isAdmin(e) && e.active !== false && (item.role !== "Administrateur" || !item.active) && !state.employees.some(x => x.id !== e.id && x.role === ADMIN_ROLE && x.active !== false)) return formError(form, t("lastAdmin")); if (e.id) Object.assign(state.employees.find(x => x.id === e.id), item); else state.employees.push(item); safeSave(() => { render(); toast(t("employeeSaved")); }, "employees"); }); }
  async function refreshFromServer(announce = false) {
    const next = await load();
    state = next;
    // Login removed: always use unrestricted local app access.
    currentUser = {
      id: "__local_owner__",
      name: "DZ Legends",
      username: "local",
      role: SUPER_ADMIN_ROLE,
      active: true,
      permissions: pages.slice(),
      actions: { view: true, add: true, edit: true, delete: true, completeSales: true, cancelOrders: true, financial: true }
    };
    page = routePage() || "dashboard";
    layout();
    updateSyncStatus();
    if (announce) toast(t("saved"));
  }

  function startPolling() {
    setInterval(async () => {
      try {
        const response = await fetch(API_BASE + "/api/state", { cache: "no-store" });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.ok || !payload.state) return;
        const incomingVersion = Number(payload.state.version || 0);
        if (incomingVersion <= Number(state.version || 0)) return;
        state = migrate(payload.state);
        lastSyncStale = Boolean(payload.stale);
        lastSyncWarning = payload.warning || "";
        const fresh = state.employees.find(e => e.id === currentUser?.id && e.active !== false);
        if (fresh) currentUser = fresh;
        if (!modal) layout();
        updateSyncStatus();
      } catch {}
    }, 60000);
  }

  async function boot() {
    if (booted) return;
    booted = true;
    try {
      await refreshFromServer();
      startPolling();
    } catch (error) {
      console.error("LOAD FAILED:", error);
      showConnectionError(error && error.message ? error.message : "Le serveur central est inaccessible.");
    }
  }

  boot();
})();