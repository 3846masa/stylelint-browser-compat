import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.timeline-scope'] }, browserslist: 'chrome 115' }],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-scope: none(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.timeline-scope.none',
        '"none()" function specified as timeline-scope',
        'Chrome 115',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope',
      ),
    },
  ],
});
