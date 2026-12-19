import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.color-interpolation-filters'] }, browserslist: 'firefox 2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color-interpolation-filters: auto(1px);
        }
      `,
      column: 32,
      endColumn: 41,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.color-interpolation-filters.auto',
        '"auto()" function specified as color-interpolation-filters',
        'Firefox 2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation-filters',
      ),
    },
  ],
});
