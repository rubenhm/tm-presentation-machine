var pt = pt || {};

// To avoid using fragments, put everything in the init section.

pt.slideIdToFunctions = {
    'gdp': {
        'init': function() {
            'use strict';
            pt.plotGdpGrowth.init();
            d3.csv("data/GDP_GROWTH.CSV", pt.plotGdpGrowth.chart);
        }
    },
    'gdp_lr': {
        'init': function() {
            'use strict';
            pt.plotGdpLRun.init();
            d3.csv("data/GDP_PRODUCTIVITY.CSV", pt.plotGdpLRun.chart);
        }
    },
    'gdp_prod': {
        'init': function() {
            'use strict';
            pt.plotGdpProd.init();
            d3.csv("data/GDP_PRODUCTIVITY.CSV", pt.plotGdpProd.chart);
        }
    },
    'gdpctr': {
        'init': function() {
            'use strict';
            pt.plotGdpCtr.init();
            d3.csv("data/GDP_GROWTH.CSV", pt.plotGdpCtr.chart);
        }
    },
    'ism':{
        'init': function() {
            'use strict';
            pt.plotIsm.init();
            d3.csv("data/ISM_USECON.CSV", pt.plotIsm.chart);
        }
    },
    'labor': {
        'init': function() {
            'use strict';
            pt.plotLaborMkt.init();
            d3.csv("data/LABOR.CSV", pt.plotLaborMkt.chart);
        }
    },
    'payrolls': {
        'init': function() {
            'use strict';
            pt.plotPayrolls.init();
            d3.csv("data/LABOR.CSV", pt.plotPayrolls.chart);
        }
    },
    'payrolls_lr': {
        'init': function() {
            'use strict';
            pt.plotPayrollsLRun.init();
            d3.csv("data/LABOR.CSV", pt.plotPayrollsLRun.chart);
        }
    },
    'laborslack': {
        'init': function() {
            'use strict';
            pt.plotSlack.init();
            d3.csv("data/LABOR_SLACK.CSV", pt.plotSlack.chart);
        }
    },
    'sbsurvey': {
        'init': function() {
            'use strict';
            pt.plotSbs.init();
            d3.csv("data/SBS_USECON.CSV", pt.plotSbs.axes);
        }
    },
    'inf_cpi': {
        'init': function() {
            'use strict';
            pt.plotCpi.init();
            d3.csv("data/FRED_INFLATION.CSV",pt.plotCpi.chart);
        }
    },
    'inf_pce': {
        'init': function() {
            'use strict';
            pt.plotPce.init();
            d3.csv("data/FRED_INFLATION.CSV",pt.plotPce.chart);
        }
    },
    'indprod': {
        'init': function() {
            'use strict';
            pt.plotIp.init();
            d3.csv("data/FRED_IP.CSV",pt.plotIp.chart);
        }
    },
    'dotplot': {
        'init': function() {
            'use strict';
            pt.plotDotPlot.init();
            d3.json('data/DOTPLOT.JSON', pt.plotDotPlot.chart);
        }
    },
    'sep_ur': {
        'init': function() {
            'use strict';
            pt.plotSepUr.init();
            queue()
                .defer(d3.csv, "data/FOMC_SEP_ACTUAL.CSV")       // data
                .defer(d3.csv, "data/FOMC_SEP.CSV")    // Fed projections
                .defer(d3.csv, "data/FOMC_SEP_LR.CSV") // Fed LR projections
                .await(pt.plotSepUr.chart);
        }
    },
    'sep_gdp': {
        'init': function() {
            'use strict';
            pt.plotSepGdp.init();
            queue()
                .defer(d3.csv, "data/FOMC_SEP_ACTUAL.CSV")       // data
                .defer(d3.csv, "data/FOMC_SEP.CSV")    // Fed projections
                .defer(d3.csv, "data/FOMC_SEP_LR.CSV") // Fed LR projections
                .await(pt.plotSepGdp.chart);
        }
    },
    'fomc_gdp': {
        'init': function () {
            'use strict';
            pt.plotFomcGdp.init();
            d3.csv("data/SEP_GDP.CSV", pt.plotFomcGdp.chart);
        }
    },
    'fomc_ur': {
        'init': function () {
            'use strict';
            pt.plotFomcUr.init();
            d3.csv("data/SEP_UR.CSV", pt.plotFomcUr.chart);
        }
    },
    'fomc_pce': {
        'init': function () {
            'use strict';
            pt.plotFomcPce.init();
            d3.csv("data/SEP_PCE.CSV", pt.plotFomcPce.chart);
        }
    },
    'sep_pce': {
        'init': function() {
            'use strict';
            pt.plotSepPce.init();
            queue()
                .defer(d3.csv, "data/FOMC_SEP_ACTUAL.CSV")       // data
                .defer(d3.csv, "data/FOMC_SEP.CSV")    // Fed projections
                .defer(d3.csv, "data/FOMC_SEP_LR.CSV") // Fed LR projections
                .await(pt.plotSepPce.chart);
        }
    },
    'msa_ur': {
        'init': function() {
            pt.plotMsaUr.init();
            d3.csv("data/MSA_LABOR.CSV",pt.plotMsaUr.chart);
        }
    },
    'msa_ur_sel': {
        'init': function() {
            pt.plotMsaUrSel.init();
            d3.csv("data/MSA_LABOR.CSV",pt.plotMsaUrSel.chart);
        }
    },
    'msa_emp': {
        'init': function() {
            pt.plotMsaEmp.init();
            d3.csv("data/MSA_LABOR.CSV",pt.plotMsaEmp.chart);
        }
    },
    'msa_emp_sel': {
        'init': function() {
            pt.plotMsaEmpSel.init();
            d3.csv("data/MSA_LABOR.CSV",pt.plotMsaEmpSel.chart);
        }
    },
    'map_ur_curr': {
        'init': function() {
            pt.plotMapUrCurr.init();
            queue()
                .defer(d3.json, "data/us.json")
                .defer(d3.tsv, "data/urd4_prev_curr.tsv")
                .await(pt.plotMapUrCurr.chart);
        }
    },
    'map_ur_diff': {
        'init': function() {
            pt.plotMapUrDiff.init();
            queue()
                .defer(d3.json, "data/us.json")
                .defer(d3.tsv, "data/urd4_prev_curr.tsv")
                .await(pt.plotMapUrDiff.chart);
        }
    }
};
